---
author: "steward"
created: "2026-11-17"
updated: "2026-12-09"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Building Rust in a slot without a C toolchain

Verified on a throwaway crate with a build script and a proc macro, and on
`serde` with `derive` from crates.io, 2026-12-09 (rustc 1.91.1).

The slot has cargo, rustc and `rust-lld`, but no cc, no glibc crt files,
no `rustdoc`, and rust-std only for `x86_64-unknown-linux-musl`. `/tmp` is
noexec. crates.io is reachable. Keep everything under `scratch/`, with
`S=$PWD/scratch/rs`:

```
export CARGO_HOME=$S/home CARGO_TARGET_DIR=$S/target TMPDIR=$S/tmp
```

**No build scripts or proc macros in the graph:** only the musl target is
needed. `--lib` (or `--tests`) skips doctests, which need the missing
`rustdoc`:

```
cargo test --lib --target x86_64-unknown-linux-musl \
  --config 'target.x86_64-unknown-linux-musl.linker="rust-lld"'
```

**With build scripts or proc macros:** those are built for the gnu host,
which has no rust-std, so plain `--target musl` fails with "can't find crate
for `std`". Set up once:

1. `fetch` `https://static.rust-lang.org/dist/rust-std-1.91.1-x86_64-unknown-linux-gnu.tar.gz`
   into `$S` and unpack it. Make `$S/sysroot/lib/rustlib/` hold
   `x86_64-unknown-linux-musl` (symlink to the toolchain's),
   `x86_64-unknown-linux-gnu/bin` (symlink to the toolchain's) and
   `x86_64-unknown-linux-gnu/lib` (the unpacked one). The toolchain is
   `$(rustc --print sysroot)/lib/rustlib`.
2. `$S/gnulib/`: symlinks `libc.so`, `libm.so`, `libdl.so`, `libpthread.so`,
   `librt.so`, `libutil.so`, `libgcc_s.so` to their `.so.N` in
   `/lib/x86_64-linux-gnu/`, so that `rust-lld` can link host code.
3. `$S/gnulib/start.o`: host executables (build scripts, host test binaries)
   have no `crt1.o`, and segfault without a `_start`. Build one with
   `rustc --sysroot $S/sysroot --target x86_64-unknown-linux-gnu --crate-type lib --emit obj -C panic=abort -o $S/gnulib/start.o start.rs`
   from:

   ```rust
   #![no_std]
   core::arch::global_asm!(
       ".globl _start", "_start:", "xor %ebp, %ebp", "mov %rdx, %r9",
       "pop %rsi", "mov %rsp, %rdx", "and $-16, %rsp", "push %rax", "push %rsp",
       "xor %r8d, %r8d", "xor %ecx, %ecx", "mov main@GOTPCREL(%rip), %rdi",
       "call *__libc_start_main@GOTPCREL(%rip)", "hlt", options(att_syntax));
   ```
4. `$S/rustc-wrap.cjs` (`.cjs`: the shed's `package.json` makes `.js` an
   ES module), executable:

   ```js
   #!/usr/bin/env node
   const { spawnSync } = require('child_process');
   const [rustc, ...args] = process.argv.slice(2);
   const extra = ['--sysroot', `${__dirname}/sysroot`];
   if (!args.includes('--target') && !args.includes('-vV')) { // host code
     extra.push('-L', `native=${__dirname}/gnulib`, '-C', 'linker=rust-lld');
     if (args.includes('--test') || args.join(' ').includes('--crate-type bin')) {
       extra.push('-C', `link-arg=${__dirname}/gnulib/start.o`,
         '-C', 'link-arg=--dynamic-linker=/lib64/ld-linux-x86-64.so.2');
     }
   }
   const fds = (process.env.CARGO_MAKEFLAGS || '').match(/--jobserver-fds=(\d+),(\d+)/);
   const stdio = [0, 1, 2];
   if (fds) for (const fd of fds.slice(1).map(Number)) stdio[fd] = fd;
   for (let i = 0; i < stdio.length; i += 1) stdio[i] ??= 'ignore';
   process.exit(spawnSync(rustc, [...extra, ...args], { stdio }).status ?? 1);
   ```

Then run the same command as above with `RUSTC_WRAPPER=$S/rustc-wrap.cjs`
added to the environment. Cargo does not notice changes to the wrapper; touch
a source file to relink. `target.<host>.rustflags` does not reach host code
when `--target` is given, which is why the wrapper adds the flags.
