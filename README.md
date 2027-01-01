# moon-worker.github.io

Public security research and coordinated vulnerability disclosure advisories published by **Xiao Wang (PDSCS Team@CEPRI)**.

## Published Advisories (RT-Thread Smart v5.4.0, 2027-01-01)

1. **`RTT-10` (`771f82d7-5a16-5b33-a046-1deb5bb752e4`)** — [EL0-to-EL1 Privilege Escalation via Unsanitized `sigreturn` Exception Frame](https://moon-worker.github.io/advisories/2027-01-01-rt-thread-smart-sigreturn-el0-to-el1-privilege-escalation/)
2. **`RTT-02A` (`0dd714cb-9038-53fe-acd4-bd97ac1c6ecf`)** — [Missing PTE Unmap in `on_shm_varea_close()` (Dangling User RW PTE / UAF)](https://moon-worker.github.io/advisories/2027-01-01-rt-thread-smart-lwp-shm-dangling-pte-uaf/)
3. **`RTT-02B` (`242ac5ec-0180-5631-b72d-b46b4dd25520`)** — [Missing `rt_mm_lock()` in `lwp_shmat()` and `lwp_shmrm()` (Double-Free Race)](https://moon-worker.github.io/advisories/2027-01-01-rt-thread-smart-lwp-shm-missing-lock-double-free/)
4. **`RTT-04` (`5322fdc6-c11d-55e8-a9e9-0b774965c03f`)** — [Unfiltered `sys_rt_timer_control()` Exposes and Replaces EL1 Timer Callbacks](https://moon-worker.github.io/advisories/2027-01-01-rt-thread-smart-sys-rt-timer-control-callback-overwrite/)

Static HTML/CSS/JS site with zero external CDN dependencies and `.nojekyll` enabled for GitHub Pages.
