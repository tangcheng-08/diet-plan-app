(() => {
  const config = window.XIAOZHU_CLOUD;
  if (!config || !window.supabase?.createClient) {
    console.error("Supabase client is unavailable.");
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  const SHARED_KEYS = new Set([
    STORAGE.training,
    STORAGE.outsideMeals,
    STORAGE.feedback,
    STORAGE.shoppingProgress,
    STORAGE.emergency,
    STORAGE.trackingStart
  ]);

  const PRIVATE_KEYS = new Set([
    STORAGE.logs,
    STORAGE.goals,
    STORAGE.profileDetails,
    STORAGE.themes,
    STORAGE.periodRecords,
    STORAGE.trainingHistory,
    STORAGE.avatars,
    STORAGE.dailyNotes
  ]);

  const state = {
    ready: false,
    applyingRemote: false,
    coupleId: null,
    coupleInviteCode: "",
    userId: null,
    memberSlot: "a",
    channel: null,
    pendingWrites: new Map(),
    writeTimers: new Map(),
    entering: false
  };

  const authMessage = (message) => {
    const element = document.querySelector("#authMessage");
    if (element) element.textContent = message;
  };

  const showAuth = (message = "") => {
    document.querySelector("#appShell").hidden = true;
    document.querySelector("#authScreen").hidden = false;
    authMessage(message);
    document.querySelector("#showRegister").hidden = false;
    setAuthMode("login");
  };

  const showAuthError = (error, fallback) => {
    console.error(error);
    authMessage(error?.message ? `${fallback}：${error.message}` : fallback);
  };

  const currentProfilePayload = () => {
    const profile = getProfileDetails(state.memberSlot);
    return {
      display_name: getMemberName(state.memberSlot),
      sex: profile.sex === "female" ? "female" : "male",
      age: Number(profile.age) || null,
      height: Number(profile.height) || null,
      avatar_url: avatars[state.memberSlot] || null
    };
  };

  const writeLocal = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Cloud state remains available for the current session.
    }
  };

  const applySharedValue = (key, value) => {
    if (key === STORAGE.training) trainingRecords = value || {};
    else if (key === STORAGE.outsideMeals) outsideMeals = Array.isArray(value) ? value : [];
    else if (key === STORAGE.feedback) dishFeedback = value || {};
    else if (key === STORAGE.shoppingProgress) shoppingProgress = value || {};
    else if (key === STORAGE.emergency) emergencyNotices = Array.isArray(value) ? value : [];
    else if (key === STORAGE.trackingStart) {
      if (value?.value) localStorage.setItem(key, value.value);
      else if (typeof value === "string") localStorage.setItem(key, value);
    } else return;

    writeLocal(key, value);
  };

  const applyPrivateValue = (key, value, slot) => {
    if (key === STORAGE.logs) {
      const own = Array.isArray(value) ? value.filter((entry) => entry.personId === slot) : [];
      logs = [...logs.filter((entry) => entry.personId !== slot), ...own];
    } else if (key === STORAGE.goals) {
      goals = { ...goals, ...(value && typeof value === "object" ? value : {}) };
    } else if (key === STORAGE.profileDetails) {
      profileDetails = { ...profileDetails, ...(value && typeof value === "object" ? value : {}) };
    } else if (key === STORAGE.themes) {
      themes = { ...themes, ...(value && typeof value === "object" ? value : {}) };
    } else if (key === STORAGE.periodRecords) {
      const own = Array.isArray(value) ? value.filter((entry) => entry.memberId === slot) : [];
      periodRecords = [...periodRecords.filter((entry) => entry.memberId !== slot), ...own];
    } else if (key === STORAGE.trainingHistory) {
      const own = Array.isArray(value) ? value.filter((entry) => entry.memberId === slot) : [];
      trainingHistory = [...trainingHistory.filter((entry) => entry.memberId !== slot), ...own];
    } else if (key === STORAGE.avatars) {
      const own = value && typeof value === "object" ? value[slot] : null;
      if (own) avatars = { ...avatars, [slot]: own };
    } else if (key === STORAGE.dailyNotes) {
      const own = value && typeof value === "object" ? value : {};
      dailyNotes = { ...dailyNotes, [slot]: own[slot] || own };
    } else return;

    writeLocal(key, key === STORAGE.goals ? goals : key === STORAGE.profileDetails ? profileDetails :
      key === STORAGE.themes ? themes : key === STORAGE.avatars ? avatars :
      key === STORAGE.dailyNotes ? dailyNotes : key === STORAGE.logs ? logs :
      key === STORAGE.periodRecords ? periodRecords : trainingHistory);
  };

  const sanitizedPrivateValue = (key, value) => {
    const slot = state.memberSlot;
    if (key === STORAGE.logs) {
      return Array.isArray(value) ? value.filter((entry) => entry.personId === slot) : [];
    }
    if (key === STORAGE.periodRecords) {
      return Array.isArray(value) ? value.filter((entry) => entry.memberId === slot) : [];
    }
    if (key === STORAGE.trainingHistory) {
      return Array.isArray(value) ? value.filter((entry) => entry.memberId === slot) : [];
    }
    if ([STORAGE.goals, STORAGE.avatars, STORAGE.dailyNotes].includes(key)) {
      return { [slot]: value?.[slot] ?? {} };
    }
    if (key === STORAGE.profileDetails || key === STORAGE.themes) {
      return { [slot]: value?.[slot] ?? {} };
    }
    return value;
  };

  const mergePrivateIntoMemory = (key, value) => {
    const slot = state.memberSlot;
    if (key === STORAGE.goals || key === STORAGE.profileDetails || key === STORAGE.themes) {
      return { ...value, [slot]: value[slot] || value };
    }
    if (key === STORAGE.avatars || key === STORAGE.dailyNotes) {
      return value?.[slot] !== undefined ? value : { ...value, [slot]: value };
    }
    return value;
  };

  const refreshUI = () => {
    renderMemberNames();
    renderAllForCurrentUser();
  };

  const scheduleWrite = (key, task) => {
    state.pendingWrites.set(key, task);
    clearTimeout(state.writeTimers.get(key));
    state.writeTimers.set(
      key,
      setTimeout(async () => {
        const nextTask = state.pendingWrites.get(key);
        state.pendingWrites.delete(key);
        state.writeTimers.delete(key);
        try {
          await nextTask?.();
        } catch (error) {
          console.error("Cloud write failed", key, error);
        }
      }, 180)
    );
  };

  const persistShared = (key, value) =>
    client.from("shared_state").upsert(
      {
        couple_id: state.coupleId,
        state_key: key,
        value,
        updated_by: state.userId,
        updated_at: new Date().toISOString()
      },
      { onConflict: "couple_id,state_key" }
    );

  const persistPrivate = (key, value) =>
    client.from("private_state").upsert(
      {
        couple_id: state.coupleId,
        user_id: state.userId,
        state_key: key,
        value: sanitizedPrivateValue(key, value),
        updated_at: new Date().toISOString()
      },
      { onConflict: "couple_id,user_id,state_key" }
    );

  const updateOwnProfile = async () => {
    if (!state.ready || !state.userId) return;
    const { error } = await client.from("profiles").update(currentProfilePayload()).eq("id", state.userId);
    if (error) console.error("Profile update failed", error);
  };

  window.cloudPersistState = (key, value) => {
    if (!state.ready || state.applyingRemote || !state.coupleId || !state.userId) return;
    if (key === STORAGE.members) {
      if (currentAccount) currentAccount.displayName = members[state.memberSlot];
      scheduleWrite("profile:name", updateOwnProfile);
      return;
    }
    if (key === STORAGE.profileDetails || key === STORAGE.avatars) {
      scheduleWrite(`profile:${key}`, updateOwnProfile);
    }
    if (SHARED_KEYS.has(key)) {
      scheduleWrite(`shared:${key}`, () => persistShared(key, value));
      return;
    }
    if (PRIVATE_KEYS.has(key)) {
      scheduleWrite(`private:${key}`, () => persistPrivate(key, value));
    }
  };

  const getMyMembership = async () => {
    const { data, error } = await client
      .from("couple_members")
      .select("couple_id,member_slot,user_id")
      .eq("user_id", state.userId)
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    return data;
  };

  const ensureMembership = async (mode, inviteCode) => {
    const existing = await getMyMembership();
    if (existing) return existing.couple_id;
    if (mode === "join") {
      const { data, error } = await client.rpc("join_couple", { p_invite_code: inviteCode });
      if (error) throw error;
      return data;
    }
    const { data, error } = await client.rpc("create_couple", { p_name: "小猪养成日记" });
    if (error) throw error;
    return data;
  };

  const loadProfilesAndCouple = async () => {
    const membership = await getMyMembership();
    if (!membership) throw new Error("还没有加入情侣空间");

    state.coupleId = membership.couple_id;
    state.memberSlot = membership.member_slot === "b" ? "b" : "a";
    currentUserId = state.memberSlot;

    const [{ data: memberRows, error: memberError }, { data: couple, error: coupleError }] =
      await Promise.all([
        client.from("couple_members").select("user_id,member_slot").eq("couple_id", state.coupleId),
        client.from("couples").select("id,name,invite_code").eq("id", state.coupleId).single()
      ]);
    if (memberError) throw memberError;
    if (coupleError) throw coupleError;

    const userIds = (memberRows || []).map((row) => row.user_id);
    const { data: profiles, error: profileError } = await client
      .from("profiles")
      .select("id,email,display_name,sex,age,height,avatar_url")
      .in("id", userIds);
    if (profileError) throw profileError;

    members = { ...DEFAULT_MEMBERS };
    profileDetails = { ...profileDetails };
    const me = profiles?.find((profile) => profile.id === state.userId);
    for (const row of memberRows || []) {
      const profile = profiles?.find((item) => item.id === row.user_id);
      const slot = row.member_slot === "b" ? "b" : "a";
      members[slot] = profile?.display_name || (slot === "a" ? "我" : "女朋友");
      profileDetails[slot] = {
        sex: profile?.sex || (slot === "a" ? "male" : "female"),
        age: Number(profile?.age) || (slot === "a" ? 29 : 25),
        height: Number(profile?.height) || (slot === "a" ? 179 : 162)
      };
      if (profile?.avatar_url) avatars[slot] = profile.avatar_url;
    }

    state.coupleInviteCode = couple.invite_code;
    currentAccount = {
      id: state.userId,
      memberId: state.memberSlot,
      username: me?.email || "",
      displayName: members[state.memberSlot]
    };
    localStorage.setItem(STORAGE.currentUser, state.memberSlot);
    localStorage.setItem(STORAGE.members, JSON.stringify(members));
    localStorage.setItem(STORAGE.profileDetails, JSON.stringify(profileDetails));
  };

  const loadState = async () => {
    state.applyingRemote = true;
    const [{ data: sharedRows, error: sharedError }, { data: privateRows, error: privateError }] =
      await Promise.all([
        client.from("shared_state").select("state_key,value").eq("couple_id", state.coupleId),
        client
          .from("private_state")
          .select("state_key,value")
          .eq("couple_id", state.coupleId)
          .eq("user_id", state.userId)
      ]);
    if (sharedError) throw sharedError;
    if (privateError) throw privateError;

    for (const row of sharedRows || []) applySharedValue(row.state_key, row.value);
    for (const row of privateRows || []) applyPrivateValue(row.state_key, row.value, state.memberSlot);
    state.applyingRemote = false;
  };

  const subscribeToCloud = async () => {
    if (state.channel) await client.removeChannel(state.channel);
    state.channel = client
      .channel(`xiaozhu-couple-${state.coupleId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "shared_state",
          filter: `couple_id=eq.${state.coupleId}`
        },
        (payload) => {
          const row = payload.new;
          if (!row?.state_key || row.updated_by === state.userId) return;
          state.applyingRemote = true;
          applySharedValue(row.state_key, row.value);
          state.applyingRemote = false;
          refreshUI();
          showToast("已同步对方的最新操作");
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "profiles" },
        async (payload) => {
          const profile = payload.new;
          if (!profile || profile.id === state.userId) return;
          const membership = await getMyMembership();
          if (!membership) return;
          const partnerSlot = state.memberSlot === "a" ? "b" : "a";
          members[partnerSlot] = profile.display_name || members[partnerSlot];
          profileDetails[partnerSlot] = {
            sex: profile.sex || profileDetails[partnerSlot]?.sex,
            age: Number(profile.age) || profileDetails[partnerSlot]?.age,
            height: Number(profile.height) || profileDetails[partnerSlot]?.height
          };
          if (profile.avatar_url) avatars[partnerSlot] = profile.avatar_url;
          refreshUI();
        }
      )
      .subscribe();
  };

  const renderCouplePanel = () => {
    const panel = document.querySelector("#cloudCouplePanel");
    if (!panel) return;
    panel.hidden = !state.coupleInviteCode;
    document.querySelector("#coupleInviteCode").textContent = state.coupleInviteCode || "------";
  };

  const enterCloudApp = async (user) => {
    if (state.entering) return;
    state.entering = true;
    try {
      state.userId = user.id;
      await loadProfilesAndCouple();
      state.ready = true;
      await loadState();
      await subscribeToCloud();
      showAppScreen();
      authMessage("");
      renderCouplePanel();
      refreshUI();
    } catch (error) {
      state.ready = false;
      console.error(error);
      showAuth(error.message || "无法加载情侣空间");
    } finally {
      state.entering = false;
    }
  };

  const handleCloudRegister = async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("username") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    const displayName = String(data.get("displayName") || "").trim();
    const sex = data.get("sex") === "female" ? "female" : "male";
    const age = Number(data.get("age"));
    const height = Number(data.get("height"));
    const coupleMode = String(data.get("coupleMode") || "create");
    const inviteCode = String(data.get("inviteCode") || "").trim().toUpperCase();

    if (!email.includes("@") || !displayName || !age || !height || password.length < 6) {
      authMessage("请完整填写邮箱、昵称、身体资料和至少 6 位密码");
      return;
    }
    if (coupleMode === "join" && inviteCode.length !== 6) {
      authMessage("请输入对方提供的 6 位邀请码");
      return;
    }

    authMessage("正在创建账号…");
    const { data: signup, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName, sex, age, height } }
    });
    if (error) return showAuthError(error, "注册失败");
    if (!signup.session || !signup.user) {
      authMessage("注册成功，请先打开邮箱完成验证，然后回来登录");
      return;
    }

    state.userId = signup.user.id;
    try {
      await ensureMembership(coupleMode, inviteCode);
      form.reset();
      await enterCloudApp(signup.user);
    } catch (membershipError) {
      showAuthError(membershipError, "情侣空间创建失败");
    }
  };

  const handleCloudLogin = async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("username") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    authMessage("正在登录…");
    const { data: result, error } = await client.auth.signInWithPassword({ email, password });
    if (error) return showAuthError(error, "登录失败");
    event.currentTarget.reset();
    await enterCloudApp(result.user);
  };

  const handleCloudLogout = async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    state.ready = false;
    if (state.channel) await client.removeChannel(state.channel);
    state.channel = null;
    await client.auth.signOut();
    showAuth("已退出登录");
  };

  document.querySelector("#loginForm").addEventListener("submit", handleCloudLogin, true);
  document.querySelector("#registerForm").addEventListener("submit", handleCloudRegister, true);
  document.querySelector("#logoutButton").addEventListener("click", handleCloudLogout, true);

  document.querySelector("#registerCoupleMode").addEventListener("change", (event) => {
    const section = document.querySelector("#registerInviteSection");
    section.hidden = event.target.value !== "join";
    if (!section.hidden) document.querySelector("#registerInviteCode").focus();
  });

  document.querySelector("#copyCoupleInvite").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.coupleInviteCode);
      showToast("邀请码已复制");
    } catch {
      showToast(`邀请码：${state.coupleInviteCode}`);
    }
  });

  client.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") showAuth();
    if (event === "SIGNED_IN" && session?.user && !state.ready && !state.entering) {
      setTimeout(() => enterCloudApp(session.user), 0);
    }
  });

  client.auth.getSession().then(({ data }) => {
    if (data.session?.user) enterCloudApp(data.session.user);
    else showAuth();
  });
})();
