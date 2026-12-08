# Resume Materi UAS Teori PBO (Java & UML)

> **Disusun dari:** Modul Kuliah `T0`–`T16` (PENS) dan diselaraskan dengan pola soal acuan di `soal_dan_jawaban_post_test_pbo.md`.  
> **Fokus:** Poin-poin inti (*high-yield concepts*), tabel perbandingan, aturan teknis Java, dan pemetaan UML Class Diagram yang paling berpotensi keluar di UAS.

---

## Analisis Pola Soal Dosen (Acuan Post-Test)

Berdasarkan analisis 32 soal pada `soal_dan_jawaban_post_test_pbo.md`, karakteristik soal ujian dosen memiliki pola berikut:
1. **Definisi & Pembedaan Konsep Inti OOP:** Membedakan 4 pilar OOP (*Encapsulation, Inheritance, Polymorphism, Abstraction*), *is-a* vs *has-a*, *overloading* vs *overriding*, serta *function* vs *procedure*.
2. **Aturan Keyword & Sintaks Java (Termasuk Jebakan "Kecuali" & "Tidak Ada yang Benar"):**
   - Keyword penting: `extends`, `implements`, `this`, `super`, `new`, `instanceof`, `abstract`, `final`, `static`.
   - Jebakan **default access modifier** (misal `int umur;` tanpa modifier → akses `default`, bukan `public`/`private`/`protected`).
   - Jebakan penukaran urutan saat instansiasi objek (`NamaClass namaObjek = new NamaClass();`).
   - Ciri-ciri *constructor*, *abstract class*, dan *interface*.
3. **Konvensi Penulisan (Java Naming Convention & Letter Case):** Membedakan *Pascal Case*, *Camel Case*, *Snake/Pothole Case*, *Train/Kebab Case*, *All Caps*, dan *Studly Caps*.
4. **UML Class Diagram & Metrik Coupling:**
   - Notasi kompartemen, visibility (`+`, `-`, `#`, `~`), cetak miring (*abstract*), garis bawah (*static*).
   - Identifikasi **6 relasi resmi Class Diagram** (soal pilihan jamak/checkbox dengan pengecoh istilah palsu seperti *interfensi, reduksi, transisi, spesifikasi*).
   - Pengenalan **6 simbol panah UML** serta pemetaannya ke studi kasus/kode Java (misal *Composition* pada komponen UI milik `Frame`).
   - Pembacaan diagram pewarisan dan perhitungan metrik **Fan-Out / Fan-In**.

---

## Bab 1: Konsep Dasar OOP, Class, Object, Method & Constructor (`T1-3`)

### 1.1 Paradigma OOP & 4 Pilar Utama
- **OOP (*Object-Oriented Programming*):** Paradigma yang menyatukan data (**atribut/state**) dan fungsi (**method/behavior**) ke dalam satu kesatuan bernama **objek**. Cocok dan *scalable* untuk sistem berskala besar (berbeda dengan *procedural* yang menyusun langkah-langkah terpisah dari data).
- **4 Pilar Utama OOP:**
  1. **Encapsulation (Enkapsulasi):** Membungkus atribut dan method dalam satu class serta **melindungi atribut** agar tidak dapat diakses langsung dari luar class (menggunakan modifier `private` + method `public` *getter-setter*).
  2. **Abstraction (Abstraksi):** **Menyembunyikan detail implementasi** yang kompleks dan hanya menampilkan fitur/antarmuka penting ke pengguna (diimplementasikan lewat `abstract class` dan `interface`).
  3. **Inheritance (Pewarisan):** Mekanisme penurunan atribut dan method dari *parent class* (*superclass*) ke *child class* (*subclass*) menggunakan keyword `extends`. Memiliki hubungan **"is-a"** (*adalah*).
  4. **Polymorphism (Polimorfisme):** Kemampuan **method yang sama untuk berperilaku berbeda** pada class yang berbeda, atau kemampuan objek bertipe *parent* merujuk pada instance *subclass*. Dibagi menjadi 2 jenis: **Overloading** (*compile-time/static*) dan **Overriding** (*runtime/dynamic*).

### 1.2 Class, Object, Atribut, Method & Function vs Procedure
- **Class:** *Blueprint* / *template* / prototipe yang mendefinisikan atribut dan method secara umum.
- **Object (Instance):** Hasil nyata dari instansiasi sebuah class. Proses pembuatannya disebut **instantiation** menggunakan operator **`new`**.
  - Sintaks instansiasi yang benar: `NamaClass namaObjek = new NamaClass();` (Contoh: `Buah apel = new Buah();`).
  - Pengaksesan anggota objek menggunakan notasi titik (`.`): `objek.atribut` atau `objek.method()`.
- **Urutan Top-Level Element pada File `.java`:**
  1. `package` declaration
  2. `import` statements
  3. `class` definitions
- **Function vs Procedure (Method):**
  - Faktor pembeda utama: **Return Value** (nilai kembalian).
  - **Function:** Mengembalikan nilai (memiliki tipe return selain `void` dan statement `return`).
  - **Procedure:** Tidak mengembalikan nilai (bertipe `void`).
- **Struktur `public static void main(String[] args)`:**
  - `public`: Dapat diakses oleh JVM dari luar class.
  - `static`: Dapat dieksekusi langsung tanpa harus membuat instance/objek class terlebih dahulu.
  - `void`: Tidak mengembalikan nilai.
  - `String[] args`: Parameter array untuk menerima argumen dari *command line*.

### 1.3 Constructor & Reference Type
- **Constructor:** Kode khusus yang **pertama kali dijalankan** secara otomatis saat instansiasi objek (`new`).
- **Ciri-ciri Constructor (Sering keluar di soal "kecuali"):**
  1. Nama **harus sama persis** dengan nama class.
  2. **Tidak memiliki return type**, bahkan **`void` pun tidak boleh**.
  3. Tidak dapat dipanggil secara langsung seperti method biasa; harus dipanggil melalui operator **`new`** (atau `this()`/`super()` di dalam constructor lain).
  4. **Boleh memiliki parameter** sebanyak `0..n` (bisa di-*overload*).
- **Default Constructor:**
  - Dibuat otomatis oleh kompiler (*no-argument*, berisi `super()`, access modifier mengikuti class-nya) **HANYA JIKA** programmer tidak menulis constructor sama sekali.
  - **Aturan Penting:** Begitu satu constructor eksplisit ditulis (meski berparameter), **default constructor otomatis hilang**.
- **Keyword `this`:** Merujuk pada **objek saat ini** (*current instance*), misal `this.nama` (membedakan atribut dengan parameter lokal) atau `this(...)` (memanggil constructor lain di class yang sama).
- **Reference Type & Proses `new()`:**
  - Urutan saat `new` dipanggil: (1) Alokasi memori & set nilai default (`0`, `false`, `null`) → (2) Inisialisasi nilai atribut eksplisit → (3) Eksekusi constructor → (4) Pengembalian referensi alamat memori ke variabel objek.
  - **Aliasing Reference:** Jika `MyDate y = x;`, maka `x` dan `y` menunjuk ke **alamat memori objek yang sama** (bukan menyalin objek).

### 1.4 Java Naming Convention & Letter Case
| Gaya Penulisan (*Letter Case*) | Contoh | Kegunaan Standar di Java |
|---|---|---|
| **Pascal Case** (*UpperCamelCase*) | `LoginForm`, `MyClass`, `DataManager` | Nama **Class** (kata benda) dan **Interface** |
| **Camel Case** (*lowerCamelCase*) | `getName()`, `hitungLuas()`, `nilaiAkhir` | Nama **Method** (kata kerja) dan **Variabel** |
| **All Caps / Screaming Snake Case** | `MAX_VALUE`, `DB_NAME` | Nama **Konstanta** (`static final`) |
| **Snake Case / Pothole Case** | `nama_lengkap`, `jumlah_siswa` | (Umum di Python/SQL/C, bukan konvensi variabel Java) |
| **Train Case / Kebab Case** | `data-mahasiswa`, `Login-Form` | (Tidak valid sebagai identifier Java karena tanda `-`) |
| **Studly Caps** | `HoTMaiL`, `sPoNgEbOb` | Campuran huruf besar-kecil tidak beraturan |

---

## Bab 2: Enkapsulasi & Access Modifiers (`T4`)

### 2.1 Konsep Enkapsulasi & Information Hiding
- Menyembunyikan detail data (atribut dibuat `private`) agar integritas data terjaga dan tidak dimodifikasi sembarangan dari luar class.
- Akses baca/tulis dari luar class dilakukan secara terkontrol melalui method **`public` getter dan setter**.

### 2.2 Matriks Access Modifiers di Java
Satu *class feature* (class, atribut, method, constructor) **maksimal hanya boleh memiliki satu** access modifier.

| Access Modifier | Simbol UML | Class yang Sama | Package yang Sama | Subclass di Package Beda | Class Lain di Package Beda |
|---|:---:|:---:|:---:|:---:|:---:|
| **`public`** | `+` | ✅ | ✅ | ✅ | ✅ |
| **`protected`** | `#` | ✅ | ✅ | ✅ | ❌ |
| **`default`** *(tanpa keyword)* | `~` | ✅ | ✅ | ❌ | ❌ |
| **`private`** | `-` | ✅ | ❌ | ❌ | ❌ |

- **Jebakan Penting:**
  - `default` **BUKAN keyword Java untuk access modifier**! Menulis `default int x;` adalah *compile error*. Mode `default` (*package-private*) otomatis aktif jika tidak menuliskan modifier apa pun (misal: `int umur;`).
  - `public protected int x;` adalah **ilegal** (tidak boleh menggabungkan dua access modifier).
  - Top-level class hanya boleh menggunakan modifier `public` atau `default` (bukan `private`/`protected`). `private` dan `protected` dapat digunakan pada atribut, method, constructor, dan *inner class*.
  - Atribut/method `private` **tidak dapat diakses langsung oleh subclass** maupun class lain.

---

## Bab 3: Inheritance (Pewarisan) (`T5`)

### 3.1 Konsep & Jenis Inheritance di Java
- **Definisi:** Perluasan (*extension*) sebuah *parent/base/superclass* menjadi *child/subclass* menggunakan keyword **`extends`**.
- **Kata penghubung relasi:** **`is-a`** (Contoh: `Manajer` *is a* `Pegawai`).
- **Root Class:** Setiap class di Java yang tidak secara eksplisit meng-`extends` class lain secara otomatis mewarisi **`java.lang.Object`**.
- **Jenis yang Didukung Java (untuk Class):**
  - **Single Inheritance:** Satu subclass hanya boleh punya **satu** parent class langsung. (Java **tidak mendukung** *multiple inheritance* antar class untuk menghindari konflik method; solusinya memakai `interface`).
  - **Multilevel Inheritance:** Subclass dapat diturunkan lagi menjadi subclass berikutnya (`A` ← `B` ← `C`).

### 3.2 Apa yang Diwariskan & Tidak Diwariskan
- **Diwariskan:** Atribut dan method `public`, `protected`, serta `default` (jika berada dalam **package yang sama**).
- **TIDAK Diwariskan / Tidak Dapat Diakses Langsung:**
  - Member `private`.
  - Member `default` jika subclass berada di **package berbeda**.
  - **Constructor** tidak pernah diwariskan!

### 3.3 Keyword `super` & Aturan Constructor Subclass
- **`super.atribut`:** Mengakses atribut milik parent class (berguna saat terjadi *variable hiding* / nama atribut sama).
- **`super.method()`:** Memanggil method milik parent class (berguna saat method telah di-*override*).
- **`super()` / `super(arg)`:** Memanggil constructor parent class. **Wajib diletakkan pada baris pertama** constructor subclass.
- **Urutan Eksekusi Constructor:** Constructor superclass **selalu dieksekusi lebih dulu** sebelum isi constructor subclass selesai dijalankan.
- **Jebakan Compile Error:** Jika parent class hanya memiliki constructor berparameter (misal `Parent(String nama)`) dan tidak punya *no-arg constructor*, lalu subclass tidak secara eksplisit memanggil `super("...")`, maka kompiler otomatis menyisipkan `super()` → **COMPILE ERROR**.

---

## Bab 4: Overriding & Overloading (`T6`)

### 4.1 Perbandingan Method Overriding vs Method Overloading

| Aspek | Overriding (*Runtime Polymorphism*) | Overloading (*Compile-Time Polymorphism*) |
|---|---|---|
| **Lokasi** | Antara **parent class dan subclass** (wajib ada inheritance) | Dalam **satu class yang sama** atau antar parent-subclass |
| **Nama Method** | **Harus sama** | **Harus sama** |
| **Daftar Parameter** | **Harus sama persis** (jumlah, tipe, urutan) | **Harus berbeda** (jumlah, tipe data, **atau** urutan tipe) |
| **Return Type** | **Harus sama** (atau *covariant* subtype) | **Boleh sama, boleh berbeda** (beda return type saja **BUKAN** overloading!) |
| **Access Modifier** | **Sama atau lebih luas** dari parent (misal `protected` → `public` OK; `public` → `private` **ERROR**) | Bebas |
| **Checked Exception** | Tidak boleh melempar *checked exception* baru atau superclass exception dari parent | Bebas |

### 4.2 Jebakan Method Signature & Constructor Overloading
- **Method Signature di Java** = **Nama method + daftar tipe parameter** (Return type dan nama variabel parameter **TIDAK** termasuk signature).
  - `void f(int x)` dan `void f(int y)` → **SAMA (Compile Error)**, karena hanya beda nama variabel.
  - `void f(int x, String s)` dan `void f(String s, int x)` → **BEDA (Valid Overloading)**, karena urutan tipe berbeda.
  - `int f(int x)` dan `double f(int x)` → **ILEGAL (Compile Error)**, karena hanya beda return type.
- **Istilah Penting:**
  - **Overridden method:** Method asli di parent class.
  - **Overriding method:** Method pengganti di subclass.
- **Constructor Overloading:** Satu class dapat memiliki banyak constructor dengan daftar parameter berbeda. Pemanggilan antar constructor dalam class yang sama menggunakan `this(...)` di baris pertama.

---

## Bab 5: Polymorphism, VMI, `instanceof` & Object Casting (`T7`)

### 5.1 Polymorphism & Virtual Method Invocation (VMI)
- Terjadi ketika referensi bertipe *parent class* menunjuk ke objek *subclass*:
  ```java
  Employee emp = new Manager();
  ```
  - **Compile-time type** `emp` = `Employee`.
  - **Runtime type** `emp` = `Manager`.
- **Virtual Method Invocation (VMI) / Dynamic Dispatch:**
  - Syarat terjadinya VMI: ada **Polymorphism** + **Overriding**.
  - Saat `emp.info()` dipanggil, meskipun tipe referensinya `Employee`, JVM mengeksekusi method `info()` milik **`Manager`** (sesuai *runtime type*).
  - **Batasan Compile-Time:** Melalui `emp`, kita hanya bisa mengakses atribut dan method (non-private) yang dideklarasikan di `Employee`. Untuk mengakses fitur khusus `Manager`, diperlukan *downcasting*.

### 5.2 Polymorphic Arguments & Operator `instanceof`
- **Polymorphic Arguments:** Parameter method bertipe *superclass* (misal `void gajiPeg(Pegawai peg)`) dapat menerima argumen dari semua objek *subclass*-nya (`Manajer`, `Engineer`). Manfaatnya: kode lebih ringkas, efisien, dan *extensible*.
- **Operator `instanceof`:** Menghasilkan `boolean` untuk mengecek apakah suatu objek merupakan instance dari class/subclass/interface tertentu saat *runtime* sebelum melakukan *downcasting* agar aman dari `ClassCastException`.
  ```java
  if (peg instanceof Manajer) {
      Manajer m = (Manajer) peg; // Downcasting aman
  }
  ```

### 5.3 Object Reference Conversion & Casting
1. **Upcasting (Subclass → Superclass / Class → Interface):** **Implisit / Otomatis** dan selalu aman (legal saat kompilasi maupun runtime).
   - Contoh: `Citrus c = new Grapefruit();` atau `Squeezable s = new Grapefruit();`
2. **Downcasting (Superclass → Subclass / Interface → Class):** **Wajib Casting Eksplisit** `(SubClass) obj`.
   - Tanpa casting eksplisit → **Compile Error**.
   - Jika casting eksplisit dilakukan namun *runtime type* objek aslinya tidak cocok (misal `Citrus c = new Grapefruit(); Tangelo t = (Tangelo) c;`) → lolos kompilasi, tetapi melempar **`ClassCastException`** saat **runtime**.
3. **Aturan Konversi Referensi:**
   - **Interface** hanya bisa dikonversi implisit ke *superinterface*-nya atau `Object`.
   - **Class** hanya bisa dikonversi implisit ke *superclass*-nya atau *interface* yang diimplementasikannya.
   - **Array** hanya bisa dikonversi ke `Object`, `Cloneable`, `Serializable`, atau array lain dengan elemen referensi yang kompatibel.

---

## Bab 6: Abstract Class, Interface & Inner Class (`T8`)

### 6.1 Abstract Class vs Interface (Materi Paling Sering Muncul!)

| Karakteristik | Abstract Class | Interface |
|---|---|---|
| **Keyword Deklarasi** | `abstract class` | `interface` |
| **Keyword Pewarisan/Implementasi** | Subclass menggunakan `extends` | Class menggunakan `implements`; Sub-interface menggunakan `extends` |
| **Instansiasi (`new`)** | **Tidak bisa** (`new Vehicle()` → Error) | **Tidak bisa** |
| **Method** | Bisa punya **method abstrak** (tanpa body) **DAN method konkret** (dengan body, misal *Template Method*) | Secara default semua method otomatis **`public abstract`** (tanpa body) *(catatan: versi dasar/kuliah menekankan method kosong/abstract)* |
| **Atribut / Variabel** | Boleh punya atribut biasa (`private`, `protected`, `public`, non-final, dll.) | Semua variabel otomatis **`public static final`** (konstanta) |
| **Constructor** | **Bisa memiliki constructor** (dipanggil lewat `super()` oleh subclass) | **Tidak memiliki constructor** |
| **Multiple Inheritance** | Class hanya boleh `extends` **1** abstract class | Class boleh `implements` **banyak** interface; Interface boleh `extends` **banyak** interface |
| **Jika tidak implement semua method** | Subclass **wajib dideklarasikan `abstract`** | Class implementor **wajib dideklarasikan `abstract`** |

- **Urutan Keyword Gabungan:** `extends` **harus ditulis sebelum** `implements`:
  ```java
  public class Airplane extends Vehicle implements Flyer, Sailer { ... }
  ```
- **Template Method:** Method *non-abstract* (konkret) di dalam `abstract class` yang memanggil method *abstract* yang implementasinya disediakan oleh subclass.

### 6.2 Inner Class (Nested Class)
Class yang dideklarasikan di dalam class lain (nama harus berbeda dengan *outer class*). Manfaat: pengelompokan logis (*helper class*), meningkatkan enkapsulasi (inner class bisa akses member `private` outer class), dan kode lebih mudah dirawat.

| Jenis Inner Class | Posisi Deklarasi | Aturan Access Modifier | Cara Instansiasi / Catatan Penting |
|---|---|---|---|
| **1. Non-Static Inner Class** | Di dalam body Outer Class | Boleh `public`, `protected`, `private`, `default`, `abstract`, `final` | Butuh instance Outer: `Outer.Inner i = new Outer().new Inner();`. Tidak boleh punya static member kecuali `static final`. Akses outer: `Outer.this.field`. Hasil kompilasi: `Outer$Inner.class`. |
| **2. Static Inner Class** (*Static Nested Class*) | Di dalam body Outer Class dengan keyword `static` | Boleh `public`, `protected`, `private`, `default` | **Tidak butuh** objek Outer: `Outer.Inner i = new Outer.Inner();`. Boleh memiliki member `static`. Akses static member: `Outer.Inner.var`. |
| **3. Local Inner Class** | Di dalam body **method** | **Tidak boleh** punya access modifier (`public`/`private`/`protected`/`static`). Hanya boleh `final` / `abstract`. | Hanya bisa diinstansiasi di dalam method itu. Hanya bisa akses variabel lokal/parameter yang `final` (*effectively final*). Kompilasi: `Outer$1$Local.class`. |
| **4. Anonymous Inner Class** | Di dalam method/ekspresi **tanpa nama class** | **Tidak boleh** punya modifier | **Tidak punya constructor**. Boleh `extends` class atau `implements` 1 interface. Tidak boleh menambah method baru/overload yang dipanggil dari luar. Umum untuk *event listener* (`new ActionListener() { ... }`). |

---

## Bab 7: UML Class Diagram, 6 Relasi & Coupling (`T9-10`, `T12` / Post-Test)

### 7.1 Struktur & Notasi Class Diagram
Sebuah kotak class terdiri dari **3 baris/kompartemen**:
1. **Baris 1:** Nama Class (atau `<<Interface>>` di atas nama interface; nama *italic* untuk `abstract class`).
2. **Baris 2:** Daftar Atribut (`visibility nama: TipeData`).
3. **Baris 3:** Daftar Method (`visibility namaMethod(param: Tipe): ReturnType`).

**Notasi Khusus UML yang Sering Diujikan:**
- **Visibility:** `+` (`public`), `-` (`private`), `#` (`protected`), `~` (`default`).
- **Teks Miring (*Italic*):** Menandakan **abstract** (abstract class atau abstract method). Teks tegak = *concrete*.
- **Teks Bergaris Bawah (*Underline*):** Menandakan **`static`**.
- **HURUF KAPITAL + UNDERSCORE (`DB_NAME`):** Menandakan konstanta **`final`** (`static final`).

### 7.2 Enam (6) Relasi Resmi Class Diagram & Pemetaannya ke Kode Java

> **Waspada Soal Checkbox Post-Test!** 6 relasi yang sah pada UML Class Diagram hanyalah: **Association, Aggregation, Composition, Dependency, Generalization (Inheritance), dan Realization**. *(Istilah seperti Interfensi, Abstraksi, Reduksi, Spesifikasi, Transisi adalah pengecoh!)*

| No | Nama Relasi | Simbol Panah UML | Makna / Kata Hubung | Ciri Khas di Kode Java (Versi Modul PENS) |
|---|---|---|---|---|
| 1 | **Association** | Garis lurus solid (`───>` atau `───`) | *knows-a* / *uses-a* | Class B menjadi **atribut global** di Class A, tetapi Class A **TIDAK melakukan `new B()`** (objek B diinstansiasi di luar dan di-*inject* lewat setter/parameter). |
| 2 | **Generalization / Inheritance** | Garis solid + panah segitiga putih kosong (`───▷`) | ***is-a*** (pewarisan) | `class Child extends Parent` |
| 3 | **Realization** | Garis putus-putus + panah segitiga putih kosong (`- - ▷`) | *implements* | `class UserController implements IDataManager` |
| 4 | **Dependency** | Garis putus-putus + panah terbuka (`- - >`) | *depends-on* (sementara) | Class B **hanya muncul sebagai parameter/variabel lokal method** di Class A, dan **TIDAK ada `new B()`** di Class A. |
| 5 | **Aggregation** | Garis solid + wajik putih/kosong di sisi pemilik (`◇───`) | ***has-a*** (kepemilikan lemah; bagian bisa hidup terpisah) | **Versi 1:** B adalah atribut global di A dan diinstansiasi (`new B()`) di dalam method biasa (bukan constructor). **Versi 2:** B dibuat dengan `new B()` sebagai variabel lokal di dalam method A. |
| 6 | **Composition** | Garis solid + wajik hitam/penuh di sisi pemilik (`◆───`) | *part-of / owns-a* (kepemilikan kuat; lifecycle terikat erat) | Class B adalah **atribut global** di Class A **DAN langsung diinstansiasi (`new B()`)** saat deklarasi atribut **atau di dalam Constructor** Class A. Contoh: `FrameRegister` ◆── `TextField`, `Button` (jika Frame hancur, komponen UI ikut hancur). |

### 7.3 Metrik Coupling: Fan-In & Fan-Out (Muncul di Post-Test!)
- **Coupling:** Tingkat ketergantungan antar class. Desain OOP yang baik menganut **Low Coupling** (ketergantungan rendah) dan **High Cohesion** (fokus tugas tinggi dalam satu class).
- **Fan-Out (Efferent Coupling / Ketergantungan Keluar):**
  - **Jumlah class/interface lain yang digunakan/dirujuk/bergantung KELUAR oleh sebuah class X** (jumlah panah/relasi yang **keluar** dari Class X menuju class/interface lain, misal `X` extends `A`, `X` uses `B` → Fan-Out `X` = 2).
  - Fan-Out terlalu tinggi menandakan class terlalu bergantung pada banyak class lain (sulit dirawat/rapuh terhadap perubahan).
- **Fan-In (Afferent Coupling / Ketergantungan Masuk):**
  - **Jumlah class lain yang bergantung/merujuk MASUK ke sebuah class X** (jumlah panah/relasi yang **mengarah masuk** ke Class X).

---

## Bab 8: Dasar Bahasa Java, Tipe Data, Operator & Flow Control (`T16 Pelengkap`)

### 8.1 Identifier, Keywords, Tipe Primitif & Konversi
- **Aturan Identifier:** Hanya boleh diawali huruf Unicode, underscore (`_`), atau tanda dolar (`$`). Tidak boleh diawali angka, tidak boleh ada spasi, *case-sensitive*, dan tidak boleh sama dengan *reserved keyword*.
- **Reserved Keywords:** Semua huruf kecil. Ada 2 keyword yang dicadangkan namun **tidak digunakan** di Java: **`const`** dan **`goto`**.
- **8 Tipe Data Primitif:**
  - Logical: `boolean` (1 bit efektif: `true`/`false`)
  - Textual: `char` (16-bit Unicode)
  - Integral: `byte` (8-bit: -128..127), `short` (16-bit), `int` (32-bit), `long` (64-bit, akhiran `L`)
  - Floating-point: `float` (32-bit, akhiran `F`), `double` (64-bit, default literal desimal)
- **Underscore (`_`) pada Literal Numerik (Java 7+):** Hanya boleh diletakkan **di antara digit** (`1_000_000`, `0xFF_EC`). **Ilegal** di awal/akhir angka (`_52`, `52_`), bersebelahan dengan titik desimal (`3_.14`), sebelum sufiks `L`/`F` (`99_L`), atau di tengah prefix `0x` (`0_x52`).
- **Primitive Conversion:**
  - **`boolean` TIDAK bisa dikonversi** ke tipe primitif lain.
  - **Widening (Promotion — Otomatis):** `byte` → `short` → `int` → `long` → `float` → `double` (dan `char` → `int`).
  - **Narrowing (Casting — Eksplisit):** Mengubah ke tipe lebih kecil, wajib `(tipe)` (berisiko kehilangan presisi/nilai).
  - **Arithmetic Promotion:** Jika ada operan `double` → semua ke `double`; else jika `float` → `float`; else jika `long` → `long`; selain itu (`byte`/`short`/`char`) otomatis dipromosikan ke **`int`**.

### 8.2 Operator Penting
- **Short-Circuit Logical (`&&`, `||`) vs Bitwise/Logical (`&`, `|`):**
  - `&&` dan `||`: Hanya untuk operan `boolean`; **operan kanan hanya dievaluasi jika diperlukan** (*short-circuit*).
  - `&` dan `|`: Bisa untuk `boolean` maupun numerik (bitwise); **selalu mengevaluasi kedua sisi** (kiri dan kanan).
- **Ternary Operator:** `kondisi ? nilaiJikaTrue : nilaiJikaFalse` (pengganti `if-else` ringkas).
- **Bit Shift:** `<<` (*left shift*), `>>` (*signed right shift*, mempertahankan bit tanda), `>>>` (*unsigned right shift*, selalu mengisi `0` dari kiri).

### 8.3 Flow Control & Looping
- **`if (ekspresi)`:** Wajib bertipe **`boolean`**. `if (x)` dengan `x` bertipe `int` adalah **Compile Error** di Java (harus `if (x != 0)`).
- **`switch (ekspresi)`:** Mendukung `byte`, `short`, `char`, `int`, `enum`, dan **`String`** (sejak Java SE 7). **Tidak mendukung** `long`, `float`, `double`, atau `boolean`. Blok `default` setara dengan `else`.
- **`while` vs `do-while`:**
  - `while`: Cek kondisi di awal (bisa dieksekusi **0 kali** jika kondisi awal `false`).
  - `do-while`: Cek kondisi di akhir (pasti dieksekusi **minimal 1 kali**).
- **`for` & Enhanced `for-each`:** `for (int item : numbers)` untuk iterasi array/collection; `for` klasik mendukung koma untuk multi-variabel (`for (i=0, j=0; ...; i++, j++)`).
- **`break` vs `continue` (+ `label`):**
  - `break`: Menghentikan dan keluar dari loop/`switch` (atau keluar ke blok bertanda `label`).
  - `continue`: Melewati sisa iterasi saat ini dan lanjut ke iterasi berikutnya (atau ke loop bertanda `label`).

---

## Bab 9: `String`, `StringBuffer` & `StringBuilder` (`T16 Pelengkap`)

### 9.1 Perbandingan Utama
| Kelas | Sifat Mutabilitas | Thread-Safety (*Synchronized*) | Karakteristik / Kegunaan |
|---|---|---|---|
| **`String`** | **Immutable** (isi tidak bisa diubah; setiap modifikasi membuat objek baru) | Aman (*immutable*) | Menggunakan **String Literal Pool** untuk efisiensi memori literal. |
| **`StringBuffer`** | **Mutable** (isi & panjang berubah dinamis di objek yang sama) | **Synchronized** (aman untuk *multithreading*) | Lebih hemat memori dibanding `String` saat sering konkatenasi, aman untuk multi-thread. |
| **`StringBuilder`** | **Mutable** | **Non-synchronized** (tidak aman untuk *multithreading*) | **Paling cepat** untuk manipulasi string di *single-thread*. |

### 9.2 String Pool & Perbandingan String (Jebakan Klasik!)
- `String s1 = "PENS"; String s2 = "PENS";` → Keduanya menunjuk objek yang sama di **String Pool**, sehingga `s1 == s2` adalah **`true`** dan `s1.equals(s2)` adalah **`true`**.
- `String s1 = new String("PENS"); String s2 = new String("PENS");` → `new` memaksa pembuatan 2 objek baru di heap, sehingga **`s1 == s2` adalah `false`**, sedangkan **`s1.equals(s2)` adalah `true`**.
- **Kesimpulan:** `==` membandingkan **alamat memori/referensi**; `.equals()` membandingkan **isi/nilai** (*case-sensitive*); `.equalsIgnoreCase()` membandingkan isi tanpa peduli huruf besar/kecil.
- **Method `String` penting:** `charAt(i)`, `length()`, `substring(start)`, `indexOf(ch)`, `lastIndexOf(ch)`, `startsWith()`, `endsWith()`, `toLowerCase()`, `trim()` (hapus spasi tepi), `replace(old, new)`, `concat()`.

---

## Bab 10: Exception Handling (`T16 Pelengkap`)

### 10.1 Hierarki & Kategori Exception
Root hierarki adalah **`java.lang.Throwable`**, terbagi menjadi 2 cabang utama:
1. **`Error`:** Kesalahan fatal/berat (*severe problem*) di level JVM yang sulit/tidak bisa di-*recover* (contoh: `OutOfMemoryError`).
2. **`Exception`:** Kesalahan ringan (*mild error*) yang dapat ditangani program:
   - **`RuntimeException` (*Unchecked Exception*):** Kesalahan desain/logika program; tidak wajib ditangani saat kompilasi.
     - `ArithmeticException`: Pembagian integer dengan nol (`12 / 0`).
     - `NullPointerException`: Mengakses atribut/method dari referensi `null`.
     - `ArrayIndexOutOfBoundsException`: Akses indeks array di luar batas.
     - `NegativeArraySizeException`: Membuat array berukuran negatif.
   - **Checked Exception (*Other Exception*):** Kesalahan lingkungan (misal `IOException`, `FileNotFoundException`, `EOFException`, `MalformedURLException`, `SQLException`); **wajib** ditangani dengan `try-catch` atau dideklarasikan dengan `throws`.

### 10.2 Mekanisme `try`, `catch`, `finally`, `throw` & `throws`
- **`try`:** Membungkus kode yang berpotensi menimbulkan exception.
- **`catch`:** Menangkap dan menangani tipe exception tertentu (satu `try` boleh memiliki banyak `catch`).
- **`finally`:** Blok yang **SELALU dieksekusi**, baik terjadi exception maupun tidak terjadi exception.
- **`throw` vs `throws`:**
  - `throw`: Digunakan **di dalam body method** untuk melempar satu objek exception secara eksplisit (`throw new EOFException();`).
  - `throws`: Digunakan **pada deklarasi (header) method** untuk meneruskan/mendeklarasikan bahwa method tersebut dapat melempar satu atau lebih *checked exception* ke pemanggilnya.
- **Method Warisan `Throwable`:** `getMessage()` (ambil pesan error) dan `printStackTrace()` (cetak jejak error ke *error stream*).
- **Custom Exception:** Dibuat dengan cara `class NamaException extends Exception`.
- **Aturan Overriding & Exception:** Overriding method hanya boleh melempar exception yang **sama, subclass-nya, atau lebih sedikit** (bahkan tidak melempar sama sekali) dibanding *overridden method*; **dilarang** menambah *checked exception* baru atau *superclass*-nya.

---

## Bab 11: Java Collections API (`T16 Pelengkap`)

### 11.1 Perbedaan 4 Interface Utama Collections Framework
| Interface | Urutan (*Order*) | Duplikat | Implementasi Utama |
|---|---|---|---|
| **`Collection`** | Tidak dijamin (*no particular order*) | Menerima duplikat | Superinterface untuk `List` & `Set` (`add`, `remove`, `size`, `isEmpty`, `contains`, `clear`, `retainAll`) |
| **`List`** | **Terurut** (*ordered* sesuai urutan masuk/indeks) | **Menerima duplikat** | `ArrayList` (*unsynchronized*), `Vector` (*synchronized*), `LinkedList`, `Stack` |
| **`Set`** | **Tidak terurut** (*unordered*, kecuali `SortedSet`/`TreeSet` → *ascending*) | **Menolak duplikat** (elemen unik) | `HashSet` (berbasis *hashing* / `hashCode()`, akses konstan `O(1)`), `TreeSet` (*sorted*) |
| **`Map`** *(bukan subinterface `Collection`)* | Tidak terurut (kecuali `SortedMap`/`TreeMap` → *sorted by key*) | **Key unik** (tolak duplikat key); **Value boleh duplikat** | `HashMap` (*unsynchronized*, boleh `null`), `Hashtable` (*synchronized*), `TreeMap` (*sorted*, key **tidak boleh `null`**), `LinkedHashMap` |

### 11.2 Mengambil Elemen (Retrieval / Iterasi)
- **`Iterator`:** Iterasi **satu arah (*forward* / sequential)** untuk semua `Collection` (`hasNext()`, `next()`, `remove()`). Pada `Set` hasilnya *non-deterministic*, pada `List` berurutan *forward*.
- **`ListIterator`:** Subinterface `Iterator` khusus `List`. Mendukung iterasi **dua arah (*forward* & *backward*)** memakai `next()` dan `previous()`, serta dapat memodifikasi isi list.
- **`Enumeration`:** Variasi lama (*legacy*, misal pada `Vector`/`Hashtable`) yang juga **satu arah**, menggunakan `hasMoreElements()` dan `nextElement()`.
