# moon-worker.github.io

Public security research and coordinated vulnerability disclosure advisories published by **Xiao Wang (PDSCS Team@CEPRI)**.

## Published Advisories

- **2027-01-01** — [Four Kernel Privilege-Boundary & Memory-Management Vulnerabilities in RT-Thread Smart (v5.4.0)](https://moon-worker.github.io/advisories/2027-01-01-rt-thread-smart-four-kernel-vulnerabilities/)
  - `§1` `RTT-10` (`771f82d7-5a16-5b33-a046-1deb5bb752e4`) — Unsanitized `sigreturn` exception frame (EL0→EL1)
  - `§2` `RTT-02A` (`0dd714cb-9038-53fe-acd4-bd97ac1c6ecf`) — Missing PTE unmap in `on_shm_varea_close()`
  - `§3` `RTT-02B` (`242ac5ec-0180-5631-b72d-b46b4dd25520`) — Missing `rt_mm_lock()` in `lwp_shmat()` / `lwp_shmrm()`
  - `§4` `RTT-04` (`5322fdc6-c11d-55e8-a9e9-0b774965c03f`) — Unfiltered `sys_rt_timer_control()` callback commands

Static HTML/CSS/JS site with zero external CDN dependencies and `.nojekyll` enabled for GitHub Pages.
