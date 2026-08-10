from pathlib import Path
import shutil

root = Path('app')

# Move siswa pages into app/(siswa)/siswa
siswa_group = root / '(siswa)'
siswa_dir = siswa_group / 'siswa'
siswa_dir.mkdir(exist_ok=True)
for name in ['beranda','jurnal','kuis','misi','pembiasaan','profil','pustaka','sensor']:
    src = siswa_group / name
    dst = siswa_dir / name
    if src.exists():
        if dst.exists():
            shutil.rmtree(dst)
        shutil.move(str(src), str(dst))

# Move guru pages into app/(guru)/guru
guru_group = root / '(guru)'
guru_dir = guru_group / 'guru'
guru_dir.mkdir(exist_ok=True)
for name in ['beranda','kelas','jurnal']:
    src = guru_group / name
    dst = guru_dir / name
    if src.exists():
        if dst.exists():
            shutil.rmtree(dst)
        shutil.move(str(src), str(dst))

print('done')
