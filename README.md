Pertanyaan 1

Setelah menjalankan git cherry-pick b60ee4d di branch feat/tutorial-6, perubahan dari commit tersebut langsung diterapkan ke file index.vue. Pada output terminal, terlihat bahwa ada 7 baris yang ditambahkan ke file tersebut. Setelah cherry-pick, Git otomatis membuat commit baru dengan perubahan yang diambil dari commit yang dipilih.
Tidak, secara default setiap kali kita melakukan cherry-pick, Git akan langsung membuat commit baru. Namun, jika ingin melakukan cherry-pick tanpa langsung commit, kita bisa menambahkan opsi --no-commit atau -n pada perintah cherry-pick. Dengan begitu, perubahan akan masuk ke staging area dan kita bisa melakukan commit secara manual setelahnya.
Ref: https://www.git-tower.com/learn/git/faq/cherry-pick


Pertanyaan 2

Penyebab konflik tersebut adalah karena ada perubahan pada baris yang sama di file index.vue pada kedua branch, yaitu feat/tutorial-6 dan tutorial6-for-merge. Pada bagian `<p>`, masing-masing branch menambahkan baris yang berbeda, sehingga saat digabungkan dengan perintah git merge, Git tidak bisa menentukan mana yang harus dipilih secara otomatis. Akhirnya, Git menandai bagian tersebut sebagai konflik dan meminta kita untuk menyelesaikannya secara manual sebelum melakukan commit. Jadi, konflik terjadi karena ada perubahan yang saling bertabrakan di baris yang sama pada file yang sama di dua branch yang berbeda.
Ref: https://www.atlassian.com/git/tutorials/using-branches/merge-conflicts


Pertanyaan 3

Perbedaan dari git rebase --continue, git rebase --skip, dan git rebase --abort adalah sebagai berikut.
git rebase --continue digunakan setelah kita menyelesaikan konflik rebase secara manual. Perintah ini melanjutkan proses rebase ke commit berikutnya.
git rebase --skip kalau ada commit yang bermasalah atau tidak bisa diaplikasikan, kita bisa melewati commit tersebut dan lanjut ke commit berikutnya.
git rebase --abort kalau proses rebase terlalu rumit atau banyak konflik, kita bisa membatalkan seluruh proses rebase dan mengembalikan repository ke kondisi sebelum rebase dimulai.
Ref: https://git-scm.com/docs/git-rebase


Pertanyaan 4

Menurut saya, perbedaan utama antara Git Merge dan Git Rebase adalah cara menggabungkan perubahan dari branch lain. Merge akan membuat commit baru yang menggabungkan dua branch, sedangkan rebase akan memindahkan commit dari satu branch ke atas commit branch lain, sehingga history jadi lebih terlihat “linear”. Hasilnya commit dari branch kita akan berada di atas commit branch target, tanpa ada commit merge. Sedangkan kalau pakai merge, akan ada commit khusus yang menandakan proses penggabungan branch.
Ref: https://www.simplilearn.com/git-rebase-vs-merge-article


Pertanyaan 5

Hal pada langkah no 4 bisa terjadi karena ada perubahan di working directory yang belum di-commit, sehingga Git tidak mengizinkan checkout ke branch lain agar perubahan tersebut tidak hilang atau bentrok dengan branch tujuan. Git stash jadi solusi karena bisa menyimpan sementara perubahan yang belum di-commit, sehingga kita bisa checkout ke branch lain tanpa kehilangan perubahan. Kalau kita tidak melakukan git stash, maka kita tetap tidak bisa checkout ke branch lain sebelum commit atau membatalkan perubahan. Jadi, git stash sangat membantu untuk menyimpan perubahan sementara dan melanjutkan pekerjaan di branch lain. Jika kita tidak melakukan git stash pop, perubahan yang kita simpan dengan git stash akan tetap berada di dalam daftar stash dan tidak diterapkan ke working directory. Artinya, kita bisa pindah branch seperti biasa, tapi perubahan yang kita stash belum kembali ke file kita. Kalau ingin melanjutkan dengan perubahan tersebut, kita harus melakukan git stash pop atau git stash apply agar perubahan itu muncul lagi di working directory.
Ref: https://graphite.dev/guides/git-stash


Pertanyaan 6

Ada tiga tipe utama dari Git Reset yang biasa digunakan:
1. Soft Reset (--soft)  
   Perintah ini hanya memindahkan HEAD ke commit yang dituju, tapi perubahan di staging area (index) dan working directory tetap ada. Biasanya dipakai kalau mau mengubah commit terakhir jadi staged lagi.   
2. Mixed Reset (--mixed)  
   Ini adalah default dari git reset. HEAD dan index dipindahkan ke commit yang dituju, tapi perubahan di working directory tetap ada. File yang sudah di-commit jadi unstaged.
3. Hard Reset (--hard)  
   HEAD, index, dan working directory semuanya dipindahkan ke commit yang dituju. Semua perubahan yang belum di-commit akan hilang. Biasanya dipakai kalau ingin benar-benar menghapus semua perubahan.   
Ref: https://git-scm.com/docs/git-reset


Pertanyaan 7

Git revert adalah perintah untuk membatalkan perubahan dari commit tertentu dengan membuat commit baru yang membalikkan perubahan tersebut. Jadi, riwayat commit tetap aman dan tidak ada yang dihapus. Perbedaannya dengan git reset adalah git revert menambah commit baru untuk membatalkan perubahan, sehingga history tetap utuh. git reset memindahkan HEAD ke commit tertentu dan bisa menghapus commit setelahnya (tergantung tipe reset), sehingga history bisa berubah atau commit bisa hilang.
Ref: https://www.geeksforgeeks.org/git/git-difference-between-git-revert-checkout-and-reset/

Pertanyaan 8

ref: https://numergent.com/2016-12/Branching-workflow-git-flow-and-github-flow.html


![click here](https://gitlab.cs.ui.ac.id/apap-2025/praktikum-fe/sidating-app-fe-2306165553/-/raw/feat/tutorial-6/images/q-8.jpg)

Pertanyaan 9

ref: https://numergent.com/2016-12/Branching-workflow-git-flow-and-github-flow.html

![click here](https://gitlab.cs.ui.ac.id/apap-2025/praktikum-fe/sidating-app-fe-2306165553/-/raw/feat/tutorial-6/images/q-9.jpg)


