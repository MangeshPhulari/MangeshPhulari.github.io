(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ==================== TELEMETRY STREAM CONTENT ==================== */
    const TELEMETRY_SCRIPTS = {
        hero: {
            context: "CONTEXT: INIT_RECON",
            target: "TARGET: MANGESH_PHULARI",
            lines: [
                '<span class="syn-comment"># Operator Identity &amp; Readiness Check</span>',
                '<span class="syn-cmd">$</span> whoami --profile',
                '<span class="syn-ok">mangesh_phulari</span> <span class="syn-comment">// Pune, MH 411027</span>',
                '<span class="syn-key">role</span>: <span class="syn-str">"Penetration Tester | VAPT Analyst"</span>',
                '<span class="syn-key">certs</span>: [<span class="syn-str">"eJPT"</span>, <span class="syn-str">"CRTA"</span>, <span class="syn-str">"OSINT"</span>, <span class="syn-str">"CSF"</span>]',
                "",
                '<span class="syn-comment"># Active Testing Scope</span>',
                '<span class="syn-cmd">$</span> nmap -sC -sV --script vuln target.local',
                '<span class="syn-ok">[+]</span> OWASP Top 10 &amp; API Top 10 Coverage',
                '<span class="syn-ok">[+]</span> Reproducible PoCs + CVSS Scoring',
                '<span class="syn-ok">[+]</span> Wireshark Packet &amp; Traffic Triage',
                "",
                '<span class="syn-comment"># Tip: Click threat tags on hero to triage</span>'
            ]
        },
        about: {
            context: "CONTEXT: VAPT_METHODOLOGY",
            target: "PHASE: SEE -> TEST -> ACT",
            lines: [
                '<span class="syn-comment"># 3-Stage Assessment Pipeline</span>',
                '<span class="syn-key">01_SEE</span>  =&gt; Asset &amp; attack surface discovery',
                '          tools: [Nmap, Shodan, Gobuster]',
                '<span class="syn-key">02_TEST</span> =&gt; Manual + automated exploitation',
                '          focus: [SQLi, XSS, BAC, PrivEsc, AD]',
                '<span class="syn-key">03_ACT</span>  =&gt; CVSS v3.1 scoring &amp; remediation',
                '          output: PoC + Developer Fix Steps',
                "",
                '<span class="syn-comment"># Lab Readiness Metrics</span>',
                '<span class="syn-ok">[+]</span> PortSwigger Academy: <span class="syn-str">50+ modules</span>',
                '<span class="syn-ok">[+]</span> TryHackMe Rank: <span class="syn-str">Top 15% (29 rooms)</span>',
                '<span class="syn-ok">[+]</span> Malware Hash DB: <span class="syn-str">72,000+ sigs</span>'
            ]
        },
        experience: {
            context: "CONTEXT: FIELD_OPERATIONS",
            target: "TIMELINE: 2026_PRESENT",
            lines: [
                '<span class="syn-comment"># Verified Security Engagements</span>',
                '<span class="syn-ok">[ACTIVE]</span> Jayvik Labs (Oct 2026 - Present)',
                '  └─ Recon, exploit &amp; post-exploit (ATT&amp;CK)',
                '  └─ Python testing + Wireshark PCAP analysis',
                "",
                '<span class="syn-key">[L1]</span> Aforeserve.com Ltd. (Jul - Aug 2026)',
                '  └─ Enterprise web &amp; network OWASP Top 10',
                '  └─ Vulnerability reproduction &amp; closure',
                '  └─ Threat-intel driven test case updates',
                "",
                '<span class="syn-key">[INTERN]</span> Arica Tech Security (Feb - May 2026)',
                '  └─ Attack surface mapping on dynamic apps',
                '  └─ Metasploit + Ansible repeatable PoCs',
                '  └─ Wireshark + AI-SOC event correlation'
            ]
        },
        projects: {
            context: "CONTEXT: LABS_&_SYSTEMS",
            target: "ENV: KALI / WIN / .NET",
            lines: [
                '<span class="syn-comment"># PRJ-01: Virtualized Pentest Lab</span>',
                '<span class="syn-cmd">$</span> vboxmanage list runningvms',
                '<span class="syn-ok">"Kali-Offensive"</span>    {10.10.10.10}',
                '<span class="syn-ok">"Win10-Target"</span>      {10.10.10.20}',
                '<span class="syn-ok">"Metasploitable"</span>    {10.10.10.30}',
                '<span class="syn-warn">[!]</span> 802.11 capture via aircrack-ng',
                '<span class="syn-ok">[+]</span> API fuzzing: Postman + Burp Suite',
                "",
                '<span class="syn-comment"># PRJ-02: Signature Malware Scanner</span>',
                '<span class="syn-cmd">$</span> dotnet run --scan C:\\Samples',
                '<span class="syn-ok">[+]</span> Loaded 72,000+ MD5/SHA1/SHA256 hashes',
                '<span class="syn-ok">[+]</span> Real-time file guard active'
            ]
        },
        skills: {
            context: "CONTEXT: TOOLING_MATRIX",
            target: "MODE: OFFENSIVE_STACK",
            lines: [
                '<span class="syn-comment"># Core Security Capabilities</span>',
                '<span class="syn-key">testing</span>: [',
                '  <span class="syn-str">"VAPT"</span>, <span class="syn-str">"OWASP Top 10"</span>, <span class="syn-str">"API Top 10"</span>,',
                '  <span class="syn-str">"SQLi"</span>, <span class="syn-str">"XSS"</span>, <span class="syn-str">"Privilege Escalation"</span>,',
                '  <span class="syn-str">"Active Directory"</span>, <span class="syn-str">"MITRE ATT&amp;CK"</span>',
                ']',
                '<span class="syn-key">tools</span>: [',
                '  <span class="syn-str">"Kali"</span>, <span class="syn-str">"Nmap"</span>, <span class="syn-str">"Burp Suite"</span>, <span class="syn-str">"Metasploit"</span>,',
                '  <span class="syn-str">"Wireshark"</span>, <span class="syn-str">"Hydra"</span>, <span class="syn-str">"Gobuster"</span>, <span class="syn-str">"hashcat"</span>,',
                '  <span class="syn-str">"Postman"</span>, <span class="syn-str">"Aircrack-ng"</span>, <span class="syn-str">"Shodan"</span>',
                ']',
                '<span class="syn-key">scripting</span>: [<span class="syn-str">"Python"</span>, <span class="syn-str">"Bash"</span>, <span class="syn-str">"Ansible"</span>]'
            ]
        },
        credentials: {
            context: "CONTEXT: VERIFIED_CERTS",
            target: "ISSUERS: INE / CWL / CYBEREXAM",
            lines: [
                '<span class="syn-comment"># Active Certifications</span>',
                '<span class="syn-ok">[✓]</span> eJPT — INE Security (Nov 2026)',
                '<span class="syn-ok">[✓]</span> CRTA — CyberWarFare Labs',
                '<span class="syn-ok">[✓]</span> Certified OSINT Investigator — CyberExam',
                '<span class="syn-ok">[✓]</span> Certified Cybersecurity Practitioner (CSF)',
                '<span class="syn-ok">[✓]</span> Ethical Hacking Training — Tutedude',
                '<span class="syn-ok">[✓]</span> INE Auditing Fundamentals',
                '<span class="syn-ok">[✓]</span> Deloitte Australia Cyber Job Simulation',
                "",
                '<span class="syn-comment"># Academic &amp; Specialized Training</span>',
                '<span class="syn-key">edu</span>: B.Tech Computer Science (MGM COE)',
                '<span class="syn-key">prog</span>: Tata STRIVE - Cybershikshaa'
            ]
        },
        contact: {
            context: "CONTEXT: SECURE_DISPATCH",
            target: "STATUS: AVAILABLE",
            lines: [
                '<span class="syn-comment"># Direct Communication Endpoints</span>',
                '<span class="syn-key">email</span>: <span class="syn-str">"mangesh.m.phulari@gmail.com"</span>',
                '<span class="syn-key">phone</span>: <span class="syn-str">"+91 7397924161"</span>',
                '<span class="syn-key">loc</span>:   <span class="syn-str">"Pune, Maharashtra 411027"</span>',
                '<span class="syn-key">in</span>:    <span class="syn-str">"linkedin.com/in/mangesh-phulari24"</span>',
                '<span class="syn-key">gh</span>:    <span class="syn-str">"github.com/MangeshPhulari"</span>',
                "",
                '<span class="syn-ok">[READY]</span> Seeking entry-level Penetration',
                '        Tester or VAPT Analyst roles.'
            ]
        },
        "inspect-pentest-lab": {
            context: "INSPECT: PENTEST_LAB_ENV",
            target: "NET: 10.10.10.0/24 (ISOLATED)",
            lines: [
                '<span class="syn-comment"># Virtualized Lab Topology</span>',
                '<span class="syn-cmd">[ATTACKER]</span> Kali Linux (Nmap, Burp, Hydra)',
                '<span class="syn-cmd">[TARGET_1]</span> OWASP BWA + PortSwigger (50+ labs)',
                '<span class="syn-cmd">[TARGET_2]</span> Metasploitable + Windows Host',
                '<span class="syn-cmd">[WIRELESS]</span> 802.11 Handshake Audit (Aircrack-ng)',
                "",
                '<span class="syn-ok">[STATS]</span> 29 TryHackMe rooms &amp; CTFs',
                '<span class="syn-ok">[RANK]</span>  Top 15% globally · 5 Badges',
                '<span class="syn-ok">[API]</span>   Postman + Burp vs OWASP API Top 10'
            ]
        },
        "inspect-antivirus": {
            context: "INSPECT: AV_HASH_ENGINE",
            target: "REPO: MangeshPhulari/Antivirus-Software",
            lines: [
                '<span class="syn-comment"># Signature-Based Malware Scanner (C# / .NET)</span>',
                '<span class="syn-cmd">[INIT]</span> Loading signature database...',
                '<span class="syn-ok">[OK]</span>   72,000+ known malware hashes indexed',
                '<span class="syn-cmd">[HASH]</span> Computing MD5 / SHA1 / SHA256 digest',
                '<span class="syn-warn">[SCAN]</span> Checking prepended/appended signatures',
                '<span class="syn-ok">[GUARD]</span> Real-time directory monitor active',
                "",
                '<span class="syn-comment"># Source available on GitHub</span>'
            ]
        }
    };

    /* ==================== PANEL RENDER & TOGGLE ==================== */
    const telemetryCodeEl = document.getElementById("telemetry-code");
    const telemetryLinesEl = document.getElementById("telemetry-lines");
    const telemetryContextEl = document.getElementById("telemetry-context");
    const telemetryTargetEl = document.getElementById("telemetry-target");
    const panelToggleBtn = document.getElementById("panel-toggle-btn");

    let activeTelemetryKey = "";

    function renderTelemetry(key) {
        const payload = TELEMETRY_SCRIPTS[key];
        if (!payload || !telemetryCodeEl || !telemetryLinesEl) return;
        if (activeTelemetryKey === key) return;
        activeTelemetryKey = key;

        telemetryContextEl.textContent = payload.context;
        telemetryTargetEl.textContent = payload.target;
        telemetryCodeEl.innerHTML = payload.lines.join("\n");

        telemetryLinesEl.innerHTML = payload.lines
            .map((_, idx) => `<span>${String(idx + 1).padStart(2, "0")}</span>`)
            .join("");
    }

    function renderCustomTelemetry(context, target, lines) {
        if (!telemetryCodeEl || !telemetryLinesEl) return;
        activeTelemetryKey = "custom";
        telemetryContextEl.textContent = context;
        telemetryTargetEl.textContent = target;
        telemetryCodeEl.innerHTML = lines.join("\n");
        telemetryLinesEl.innerHTML = lines
            .map((_, idx) => `<span>${String(idx + 1).padStart(2, "0")}</span>`)
            .join("");
    }

    if (window.innerWidth < 1200) {
        document.body.classList.remove("panel-open");
        if (panelToggleBtn) panelToggleBtn.setAttribute("aria-expanded", "false");
    }

    if (panelToggleBtn) {
        panelToggleBtn.addEventListener("click", () => {
            const isOpen = document.body.classList.toggle("panel-open");
            panelToggleBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }

    renderTelemetry("hero");

    /* ==================== INTERACTIVE THREAT NODES ==================== */
    const NODE_STATES = ["detected", "identified", "solved"];
    const NODE_LABELS = {
        detected: "DETECTED",
        identified: "IDENTIFIED",
        solved: "MITIGATED"
    };

    const NODE_TELEMETRY = {
        sqli: {
            detected: [
                '<span class="syn-crit">[ALERT] OWASP A03 // SQL Injection Detected</span>',
                '<span class="syn-key">endpoint</span>: <span class="syn-str">POST /api/v1/auth/lookup</span>',
                '<span class="syn-key">cvss_v3</span>:  <span class="syn-crit">9.1 (CRITICAL)</span>',
                '<span class="syn-cmd">$</span> sqlmap -r req.txt --batch --dbs',
                '<span class="syn-warn">[!]</span> Boolean-blind payload confirmed'
            ],
            identified: [
                '<span class="syn-warn">[TRIAGE] OWASP A03 // PoC Reproduced</span>',
                '<span class="syn-key">root_cause</span>: Unparameterized SQL query',
                '<span class="syn-key">impact</span>:     Database schema &amp; token leak',
                '<span class="syn-ok">[+]</span> Reproducible Burp Suite PoC attached'
            ],
            solved: [
                '<span class="syn-ok">[PATCHED] OWASP A03 // Verified Fixed</span>',
                '<span class="syn-key">fix</span>: Parameterized prepared statements',
                '<span class="syn-ok">[✓]</span> Re-test passed — 0 injection vectors'
            ]
        },
        idor: {
            detected: [
                '<span class="syn-crit">[ALERT] API01 // Broken Object Level Auth</span>',
                '<span class="syn-key">endpoint</span>: <span class="syn-str">GET /api/users/{id}/report</span>',
                '<span class="syn-key">cvss_v3</span>:  <span class="syn-crit">8.2 (HIGH)</span>'
            ],
            identified: [
                '<span class="syn-warn">[TRIAGE] API01 // IDOR PoC Confirmed</span>',
                '<span class="syn-cmd">$</span> ffuf / Postman token swap test',
                '<span class="syn-warn">[!]</span> Cross-tenant PII accessible via UUID'
            ],
            solved: [
                '<span class="syn-ok">[PATCHED] API01 // Access Control Enforced</span>',
                '<span class="syn-key">fix</span>: Server-side ownership &amp; RBAC check',
                '<span class="syn-ok">[✓]</span> 403 Forbidden verified on unauthorized IDs'
            ]
        },
        wifi: {
            detected: [
                '<span class="syn-crit">[ALERT] 802.11 // Weak Pre-Shared Key</span>',
                '<span class="syn-cmd">$</span> airodump-ng wlan0mon --bssid AP_LAB'
            ],
            identified: [
                '<span class="syn-warn">[TRIAGE] 802.11 // 4-Way Handshake Captured</span>',
                '<span class="syn-cmd">$</span> aircrack-ng -w wordlist.txt cap.pcap'
            ],
            solved: [
                '<span class="syn-ok">[MITIGATED] 802.11 // Lab Wireless Hardened</span>',
                '<span class="syn-key">fix</span>: WPA3 / strong 20+ char passphrase',
                '<span class="syn-ok">[✓]</span> Dictionary attack resisted'
            ]
        }
    };

    document.querySelectorAll(".infection-tag").forEach((tag) => {
        tag.addEventListener("click", () => {
            const nodeKey = tag.dataset.node;
            const currentIdx = NODE_STATES.findIndex((s) => tag.classList.contains(`state-${s}`));
            const nextState = NODE_STATES[(currentIdx + 1) % NODE_STATES.length];

            NODE_STATES.forEach((s) => tag.classList.remove(`state-${s}`));
            tag.classList.add(`state-${nextState}`);

            const labelEl = tag.querySelector(".tag-state");
            if (labelEl) labelEl.textContent = NODE_LABELS[nextState];

            if (NODE_TELEMETRY[nodeKey] && NODE_TELEMETRY[nodeKey][nextState]) {
                renderCustomTelemetry(
                    `NODE: ${nodeKey.toUpperCase()}`,
                    `STATE: ${NODE_LABELS[nextState]}`,
                    NODE_TELEMETRY[nodeKey][nextState]
                );
            }
        });
    });

    /* Project Console Inspection Buttons */
    document.querySelectorAll("[data-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = `inspect-${btn.dataset.inspect}`;
            if (!document.body.classList.contains("panel-open") && window.innerWidth >= 1200) {
                document.body.classList.add("panel-open");
                if (panelToggleBtn) panelToggleBtn.setAttribute("aria-expanded", "true");
            }
            renderTelemetry(key);
        });
    });

    /* ==================== SCROLL SPY & PROGRESS ==================== */
    const progressBar = document.getElementById("scroll-progress");
    const sections = Array.from(document.querySelectorAll("[data-section]"));
    const anchorLinks = Array.from(document.querySelectorAll(".anchor-link"));
    const dockLinks = Array.from(document.querySelectorAll(".dock-link"));

    let ticking = false;

    function updateScrollState() {
        ticking = false;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

        if (progressBar) {
            progressBar.style.transform = `scaleX(${progress})`;
        }

        let currentId = "hero";
        const offset = window.innerHeight * 0.35;
        for (const sec of sections) {
            if (sec.offsetTop - offset <= scrollTop) {
                currentId = sec.dataset.section;
            }
        }

        anchorLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === currentId);
        });

        dockLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === currentId);
        });

        if (activeTelemetryKey !== "custom") {
            renderTelemetry(currentId);
        } else if (scrollTop < 120 && currentId === "hero") {
            renderTelemetry("hero");
        }
    }

    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollState);
                ticking = true;
            }
        },
        { passive: true }
    );

    // Reset custom telemetry when navigating via anchor links
    [...anchorLinks, ...dockLinks].forEach((link) => {
        link.addEventListener("click", () => {
            activeTelemetryKey = "";
        });
    });

    /* ==================== SKILLS FILTERING ==================== */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const arsenalCards = document.querySelectorAll(".arsenal-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach((b) => {
                const isSelected = b === btn;
                b.classList.toggle("active", isSelected);
                b.setAttribute("aria-selected", String(isSelected));
            });

            arsenalCards.forEach((card) => {
                const show = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !show);
            });
        });
    });

    /* ==================== MOBILE DRAWER ==================== */
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileBackdrop = document.getElementById("mobile-drawer-backdrop");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    function setDrawerState(open) {
        if (!mobileDrawer || !mobileMenuBtn) return;
        mobileDrawer.classList.toggle("is-open", open);
        mobileDrawer.setAttribute("aria-hidden", String(!open));
        mobileMenuBtn.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.contains("is-open");
            setDrawerState(!isOpen);
        });
    }

    if (mobileBackdrop) {
        mobileBackdrop.addEventListener("click", () => setDrawerState(false));
    }

    mobileNavLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
            setDrawerState(false);
        }
    });

    /* ==================== COPY TO CLIPBOARD ==================== */
    document.querySelectorAll(".copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.dataset.copy;
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                const orig = btn.textContent;
                btn.textContent = "COPIED ✓";
                setTimeout(() => {
                    btn.textContent = orig;
                }, 1800);
            } catch {
                btn.textContent = "ERROR";
            }
        });
    });

    /* ==================== CONTACT FORM (FORMSPREE) ==================== */
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (contactForm && formStatus && submitBtn) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                formStatus.className = "form-status mono-2 error";
                formStatus.textContent = "PLEASE FILL IN ALL REQUIRED FIELDS.";
                contactForm.reportValidity();
                return;
            }

            const labelSpan = submitBtn.querySelector(".btn-label");
            const origLabel = labelSpan ? labelSpan.textContent : "Send Message";
            submitBtn.disabled = true;
            if (labelSpan) labelSpan.textContent = "Transmitting...";
            formStatus.className = "form-status mono-2 muted";
            formStatus.textContent = "SENDING ENCRYPTED DISPATCH...";

            try {
                const res = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: { Accept: "application/json" }
                });

                if (res.ok) {
                    formStatus.className = "form-status mono-2 success";
                    formStatus.textContent = "MESSAGE TRANSMITTED SUCCESSFULLY.";
                    contactForm.reset();
                } else {
                    formStatus.className = "form-status mono-2 error";
                    formStatus.textContent = "SUBMISSION FAILED — EMAIL MANGESH.M.PHULARI@GMAIL.COM DIRECTLY.";
                }
            } catch {
                formStatus.className = "form-status mono-2 error";
                formStatus.textContent = "NETWORK ERROR — EMAIL MANGESH.M.PHULARI@GMAIL.COM DIRECTLY.";
            } finally {
                submitBtn.disabled = false;
                if (labelSpan) labelSpan.textContent = origLabel;
            }
        });
    }

    /* ==================== HERO TACTICAL MATRIX CANVAS ==================== */
    const canvas = document.getElementById("hero-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        const pointer = { x: -9999, y: -9999 };
        let width = 0;
        let height = 0;
        let scanY = 0;

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function drawMatrix() {
            ctx.clearRect(0, 0, width, height);
            const spacing = 34;

            for (let x = spacing / 2; x < width; x += spacing) {
                for (let y = spacing / 2; y < height; y += spacing) {
                    const dx = x - pointer.x;
                    const dy = y - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    const nearScan = Math.abs(y - scanY) < 42;

                    let alpha = 0.14;
                    let radius = 1.1;

                    if (dist < 170) {
                        const boost = 1 - dist / 170;
                        alpha += boost * 0.55;
                        radius += boost * 1.4;
                    } else if (nearScan) {
                        alpha += 0.16;
                    }

                    ctx.fillStyle = `rgba(94, 255, 136, ${alpha.toFixed(3)})`;
                    ctx.fillRect(x - radius / 2, y - radius / 2, radius, radius);
                }
            }

            if (!prefersReducedMotion) {
                const grad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 10);
                grad.addColorStop(0, "rgba(94, 255, 136, 0)");
                grad.addColorStop(1, "rgba(94, 255, 136, 0.05)");
                ctx.fillStyle = grad;
                ctx.fillRect(0, scanY - 60, width, 70);

                scanY = (scanY + 1.1) % (height + 80);
                window.requestAnimationFrame(drawMatrix);
            }
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        if (!prefersReducedMotion) {
            window.addEventListener(
                "pointermove",
                (e) => {
                    const rect = canvas.getBoundingClientRect();
                    pointer.x = e.clientX - rect.left;
                    pointer.y = e.clientY - rect.top;
                },
                { passive: true }
            );
        }

        drawMatrix();
    }

    /* ==================== FOOTER YEAR ==================== */
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
