export type Video = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
};

export type Playlist = {
  id: string;
  title: string;
  thumbnail: string;
  videoCount: number;
  videos: Video[];
};

export type Channel = {
  id: string;
  name: string;
  icon: string;
  subscribers: string;
  playlists: Playlist[];
  description?: string;
  youtubeChannelHandle?: string;
};

export const channelsData: Channel[] = [
  {
    "id": "pw-nimcet",
    "name": "PW NIMCET",
    "icon": "/images/PW NIMCET.jpg",
    "subscribers": "9.2K subscribers",
    "playlists": [
      {
        "id": "PLw6nNovS7OMmHNpgEaYEQXiS59aU3MFKL",
        "title": "NIMCET Full Course (PW)",
        "thumbnail": "https://i.ytimg.com/vi/tKwKzE9mEx8/hqdefault.jpg",
        "videoCount": 207,
        "videos": [
          {
            "id": "tKwKzE9mEx8",
            "title": "NIMCET 2026 Lines, Angles & Triangles | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/tKwKzE9mEx8/hqdefault.jpg",
            "duration": "1:02:25"
          },
          {
            "id": "PFYmwyvdCr0",
            "title": "NIMCET 2026 | Permutation And Combination | Mathematics | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/PFYmwyvdCr0/hqdefault.jpg",
            "duration": "48:39"
          },
          {
            "id": "nzhS9tkD-iU",
            "title": "NIMCET 2026 Blood Relations | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/nzhS9tkD-iU/hqdefault.jpg",
            "duration": "38:49"
          },
          {
            "id": "wIC-gNk2l1k",
            "title": "👉 NIMCET 2026 | Factorial Notation & Theorem of Permutation | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/wIC-gNk2l1k/hqdefault.jpg",
            "duration": "52:07"
          },
          {
            "id": "2M7H5U03z5A",
            "title": "NIMCET 2026 Blood Relations | Part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/2M7H5U03z5A/hqdefault.jpg",
            "duration": "45:35"
          },
          {
            "id": "khA3Po5u2Hs",
            "title": "NIMCET 2026 Number System | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/khA3Po5u2Hs/hqdefault.jpg",
            "duration": "56:00"
          },
          {
            "id": "bXracUbj3EQ",
            "title": "NIMCET 2026 Restricted Permutation | Permutation And Combination | Mathematics | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/bXracUbj3EQ/hqdefault.jpg",
            "duration": "47:39"
          },
          {
            "id": "OSesyX_G8d0",
            "title": "NIMCET 2026 Syllogism | Class 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/OSesyX_G8d0/hqdefault.jpg",
            "duration": "46:49"
          },
          {
            "id": "L1XSJroxtVo",
            "title": "NIMCET 2026 Quadrilateral, Polygon, Mensuration | Quantitative Aptitude | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/L1XSJroxtVo/hqdefault.jpg",
            "duration": "57:48"
          },
          {
            "id": "fLhZYem351c",
            "title": "NIMCET 2026 Syllogism | Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/fLhZYem351c/hqdefault.jpg",
            "duration": "47:34"
          },
          {
            "id": "GFBRN8vr76Y",
            "title": "NIMCET 2026 Circular Permutation | Permutation And Combination | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/GFBRN8vr76Y/hqdefault.jpg",
            "duration": "39:45"
          },
          {
            "id": "PM-CeaCOZSY",
            "title": "NIMCET 2026 Secondary Storage Devices | Computer Science | NIMCET 2026 | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/PM-CeaCOZSY/hqdefault.jpg",
            "duration": "50:03"
          },
          {
            "id": "qsEtCbAK7-Y",
            "title": "NIMCET 2026 Permutations and Combinations (P&C) | Quantitative Aptitude | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/qsEtCbAK7-Y/hqdefault.jpg",
            "duration": "1:01:31"
          },
          {
            "id": "kL1_tI7gUxQ",
            "title": "NIMCET 2026 NUMBER SERIES | Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/kL1_tI7gUxQ/hqdefault.jpg",
            "duration": "48:47"
          },
          {
            "id": "Ge9ejhevNr8",
            "title": "NIMCET 2026 DIRECTION TEST | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Ge9ejhevNr8/hqdefault.jpg",
            "duration": "54:05"
          },
          {
            "id": "XX2ScDRv29M",
            "title": "NIMCET 2026 Probability | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #probability #norcet",
            "thumbnail": "https://i.ytimg.com/vi/XX2ScDRv29M/hqdefault.jpg",
            "duration": "57:57"
          },
          {
            "id": "pMRBmC-NjNw",
            "title": "NIMCET 2026 Logical Reasoning Weekly Test | Live Quiz & Discussion | PW NIMCET #nimcet #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/pMRBmC-NjNw/hqdefault.jpg",
            "duration": "52:48"
          },
          {
            "id": "yg4prTRgWlk",
            "title": "NIMCET 2026 Ratio & Percentage | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #norcet",
            "thumbnail": "https://i.ytimg.com/vi/yg4prTRgWlk/hqdefault.jpg",
            "duration": "58:26"
          },
          {
            "id": "BIraJ_nfEx0",
            "title": "NIMCET 2026 Ratio & Percentage| Part 2 | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #norcet",
            "thumbnail": "https://i.ytimg.com/vi/BIraJ_nfEx0/hqdefault.jpg",
            "duration": "53:44"
          },
          {
            "id": "i-hBz2jQKg8",
            "title": "NIMCET 2026 Formation of Groups | Permutation And Combination | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/i-hBz2jQKg8/hqdefault.jpg",
            "duration": "46:00"
          },
          {
            "id": "6bj_Zx5P-t0",
            "title": "NIMCET 2026 Computer Input Devices | Computer Science | NIMCET 2026 | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/6bj_Zx5P-t0/hqdefault.jpg",
            "duration": "52:49"
          },
          {
            "id": "AOa_C_AXNkQ",
            "title": "NIMCET 2026 Pascal Triangles | Binomial theorem | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/AOa_C_AXNkQ/hqdefault.jpg",
            "duration": "40:56"
          },
          {
            "id": "DbvaIHgdb1g",
            "title": "NIMCET 2026 Analogy | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/DbvaIHgdb1g/hqdefault.jpg",
            "duration": "45:59"
          },
          {
            "id": "srApYzZbdZ8",
            "title": "NIMCET 2026 Ratio & Proportion revision | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/srApYzZbdZ8/hqdefault.jpg",
            "duration": "53:47"
          },
          {
            "id": "UeU-oxrVi-8",
            "title": "NIMCET 2026 Calendar | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/UeU-oxrVi-8/hqdefault.jpg",
            "duration": "46:03"
          },
          {
            "id": "JoCBf2xsd6o",
            "title": "NIMCET 2026 Inequalities | Algebra | Mathematics | PW NIMCET #nimcet #nimcet2026 #nimcetpreparation",
            "thumbnail": "https://i.ytimg.com/vi/JoCBf2xsd6o/hqdefault.jpg",
            "duration": "48:05"
          },
          {
            "id": "oHtcduhQ0qI",
            "title": "NIMCET 2026 Inequalities Part 2 | Algebra | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/oHtcduhQ0qI/hqdefault.jpg",
            "duration": "51:34"
          },
          {
            "id": "yxNGYVxZBZ8",
            "title": "NIMCET 2026 Averages | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/yxNGYVxZBZ8/hqdefault.jpg",
            "duration": "56:14"
          },
          {
            "id": "doeLDlkPb88",
            "title": "NIMCET 2026 Mixtures and Alligations | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/doeLDlkPb88/hqdefault.jpg",
            "duration": "44:53"
          },
          {
            "id": "PhvBC8O6zTw",
            "title": "NIMCET 2026 Mixtures and Alligations Part 2 | Quantitative Aptitude | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/PhvBC8O6zTw/hqdefault.jpg",
            "duration": "57:39"
          },
          {
            "id": "2-7tuF8dGac",
            "title": "NIMCET 2026 Non Verbal Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/2-7tuF8dGac/hqdefault.jpg",
            "duration": "38:42"
          },
          {
            "id": "PT4NiO3o3vY",
            "title": "NIMCET 2026 Inequalities Part 3 | Algebra | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/PT4NiO3o3vY/hqdefault.jpg",
            "duration": "43:28"
          },
          {
            "id": "V_EmYEj21QM",
            "title": "NIMCET 2026 odd one out | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/V_EmYEj21QM/hqdefault.jpg",
            "duration": "43:09"
          },
          {
            "id": "26ORh_pYfP4",
            "title": "NIMCET 2026 Time Speed Distance Revision | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/26ORh_pYfP4/hqdefault.jpg",
            "duration": "56:29"
          },
          {
            "id": "q2bwRy8t8nY",
            "title": "Types of threats to operating system security | Computer Science | NIMCET 2026 #nimcetentrance",
            "thumbnail": "https://i.ytimg.com/vi/q2bwRy8t8nY/hqdefault.jpg",
            "duration": "44:39"
          },
          {
            "id": "O03fvDZz0_c",
            "title": "Nimcet 2026 Inverse Trigonometry Function | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/O03fvDZz0_c/hqdefault.jpg",
            "duration": "1:14:41"
          },
          {
            "id": "E1Xc0mT3jDo",
            "title": "NIMCET 2026 Weekly Revision | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/E1Xc0mT3jDo/hqdefault.jpg",
            "duration": "43:40"
          },
          {
            "id": "PAZ-2jD5ep0",
            "title": "NIMCET 2026 Time Speed Distance Revision part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/PAZ-2jD5ep0/hqdefault.jpg",
            "duration": "45:32"
          },
          {
            "id": "1luDQZaKcOE",
            "title": "Nimcet 2026 TRIGONOMETRIC RATIO | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/1luDQZaKcOE/hqdefault.jpg",
            "duration": "1:16:05"
          },
          {
            "id": "U0bfM2BZ5e4",
            "title": "NIMCET 2026 Symbol based problems | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/U0bfM2BZ5e4/hqdefault.jpg",
            "duration": "44:46"
          },
          {
            "id": "_Bjnb1EccTY",
            "title": "NIMCET 2026 Dice| Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/_Bjnb1EccTY/hqdefault.jpg",
            "duration": "48:46"
          },
          {
            "id": "xx6COkP3qaY",
            "title": "NIMCET 2026 Problems on Age | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/xx6COkP3qaY/hqdefault.jpg",
            "duration": "40:31"
          },
          {
            "id": "hv6Ca4ntq7I",
            "title": "Nimcet 2026 TRIGONOMETRIC RATIO| PART 2 | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/hv6Ca4ntq7I/hqdefault.jpg",
            "duration": "55:01"
          },
          {
            "id": "vUoZbxZfidQ",
            "title": "Height & Distance | NIMCET 2026 Question Practice Session | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/vUoZbxZfidQ/hqdefault.jpg",
            "duration": "44:19"
          },
          {
            "id": "sRXw80EYro4",
            "title": "NIMCET 2026 Data Sufficiency | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/sRXw80EYro4/hqdefault.jpg",
            "duration": "43:28"
          },
          {
            "id": "ohkCClZbVcg",
            "title": "NIMCET 2026 Revision Mix Bag | Part 2| Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/ohkCClZbVcg/hqdefault.jpg",
            "duration": "38:17"
          },
          {
            "id": "OSTQX0HYQ3s",
            "title": "NIMCET 2026 Counting of figures | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/OSTQX0HYQ3s/hqdefault.jpg",
            "duration": "49:20"
          },
          {
            "id": "4QBjnBW6vTE",
            "title": "Height & Distance part 2 | NIMCET 2026 Question Practice Session | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/4QBjnBW6vTE/hqdefault.jpg",
            "duration": "52:31"
          },
          {
            "id": "JP3ARHfg4_g",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/JP3ARHfg4_g/hqdefault.jpg",
            "duration": "39:47"
          },
          {
            "id": "zMaYDjreggg",
            "title": "NIMCET 2026 Alphanumeric Series | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/zMaYDjreggg/hqdefault.jpg",
            "duration": "47:34"
          },
          {
            "id": "8U2qqcvi4oM",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/8U2qqcvi4oM/hqdefault.jpg",
            "duration": "44:04"
          },
          {
            "id": "Qbxzt7PzENc",
            "title": "Height & Distance PYQs | NIMCET 2026 Question Practice Session | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Qbxzt7PzENc/hqdefault.jpg",
            "duration": "45:02"
          },
          {
            "id": "eUFYBPVctJ4",
            "title": "NIMCET 2026 Statement Based Questions part 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/eUFYBPVctJ4/hqdefault.jpg",
            "duration": "41:19"
          },
          {
            "id": "4NgEbXT_WEM",
            "title": "NIMCET 2026 System Software | Computer Science | NIMCET 2026 #nimcetentrance",
            "thumbnail": "https://i.ytimg.com/vi/4NgEbXT_WEM/hqdefault.jpg",
            "duration": "37:10"
          },
          {
            "id": "HfmQjzqM6WI",
            "title": "Indefinite Integration 01: Basics & Reverse Differentiation | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/HfmQjzqM6WI/hqdefault.jpg",
            "duration": "51:09"
          },
          {
            "id": "cyjO_zY589s",
            "title": "NIMCET 2026 Statement Based Questions part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/cyjO_zY589s/hqdefault.jpg",
            "duration": "42:10"
          },
          {
            "id": "CUPCOG05nt8",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/CUPCOG05nt8/hqdefault.jpg",
            "duration": "45:47"
          },
          {
            "id": "DsCc8A8GmdM",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/DsCc8A8GmdM/hqdefault.jpg",
            "duration": "41:58"
          },
          {
            "id": "uljWSHAqX6w",
            "title": "Basic Mathematics (Inequalities) Part 1 | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/uljWSHAqX6w/hqdefault.jpg",
            "duration": "1:30:45"
          },
          {
            "id": "q10Js1Zj7Ik",
            "title": "Indefinite Integration 02: Integration by Basic Manipulation and Substitution | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/q10Js1Zj7Ik/hqdefault.jpg",
            "duration": "57:30"
          },
          {
            "id": "BKj0vsnej9c",
            "title": "NIMCET 2026 Practice session part 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/BKj0vsnej9c/hqdefault.jpg",
            "duration": "47:31"
          },
          {
            "id": "Tq_O2bL_-X0",
            "title": "Basic Mathematics (Inequalities) Part 2 | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Tq_O2bL_-X0/hqdefault.jpg",
            "duration": "1:33:10"
          },
          {
            "id": "2uPJXykPvOA",
            "title": "NIMCET 2026 Important PYQs | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/2uPJXykPvOA/hqdefault.jpg",
            "duration": "42:22"
          },
          {
            "id": "zXsEVCFT0-4",
            "title": "Basic Mathematics (Logarithmic & Exponential Function) | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/zXsEVCFT0-4/hqdefault.jpg",
            "duration": "1:36:38"
          },
          {
            "id": "_R_VgzmX4y4",
            "title": "NIMCET 2026 Practice Session Part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/_R_VgzmX4y4/hqdefault.jpg",
            "duration": "46:36"
          },
          {
            "id": "QFgAhuLlDWk",
            "title": "NIMCET 2026 Important PYQs | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/QFgAhuLlDWk/hqdefault.jpg",
            "duration": "43:39"
          },
          {
            "id": "5j_ZbmU7eIc",
            "title": "Quadratic Equation Part-I | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/5j_ZbmU7eIc/hqdefault.jpg",
            "duration": "1:35:16"
          },
          {
            "id": "b6lM_WG6dGk",
            "title": "NIMCET 2026 Important PYQs Part 7 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/b6lM_WG6dGk/hqdefault.jpg",
            "duration": "41:18"
          },
          {
            "id": "RI_ekLfnlXE",
            "title": "Quadratic Equation Part- 2 | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/RI_ekLfnlXE/hqdefault.jpg",
            "duration": "1:37:32"
          },
          {
            "id": "bot3Ut-1aeA",
            "title": "NIMCET 2026 | Indefinite Integration 03: Integration by Substitution | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/bot3Ut-1aeA/hqdefault.jpg",
            "duration": "47:54"
          },
          {
            "id": "BVGO0yjMA2E",
            "title": "Indefinite Integration 04: Integration by Parts & 2 Special Forms | NIMCET 2026 #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/BVGO0yjMA2E/hqdefault.jpg",
            "duration": "44:58"
          },
          {
            "id": "E-qrt0wozkQ",
            "title": "Quadratic Equation Location of Roots | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/E-qrt0wozkQ/hqdefault.jpg",
            "duration": "1:18:22"
          },
          {
            "id": "yh_ilqIJlAQ",
            "title": "NIMCET 2026 Important PYQs Part 8 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/yh_ilqIJlAQ/hqdefault.jpg",
            "duration": "54:08"
          },
          {
            "id": "58Z5CyTy5zo",
            "title": "Sequence and Series (Arithmetic Progression) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/58Z5CyTy5zo/hqdefault.jpg",
            "duration": "1:14:05"
          },
          {
            "id": "XbGT84jWFiQ",
            "title": "NIMCET 2026 Practice Session Day 3 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/XbGT84jWFiQ/hqdefault.jpg",
            "duration": "47:55"
          },
          {
            "id": "oGgVw0iWrpA",
            "title": "NIMCET MCQ Series Arithmetic, Geometric, Harmonic Progressions #1| NIMCET 2026 #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/oGgVw0iWrpA/hqdefault.jpg",
            "duration": "1:26:39"
          },
          {
            "id": "XK42Lq9Wvy4",
            "title": "NIMCET 2026 Practice Session Day 4 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/XK42Lq9Wvy4/hqdefault.jpg",
            "duration": "48:19"
          },
          {
            "id": "eY8IlUAyles",
            "title": "NIMCET 2026 | Arithmetic & Geometric Progressions (AP & GP) Part 1 | MCQ Series by Keshav Sir 🚀",
            "thumbnail": "https://i.ytimg.com/vi/eY8IlUAyles/hqdefault.jpg",
            "duration": "1:08:38"
          },
          {
            "id": "pJ-PfDMpMKg",
            "title": "NIMCET 2026 Practice Session Day 5 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/pJ-PfDMpMKg/hqdefault.jpg",
            "duration": "50:10"
          },
          {
            "id": "5Sx2Mlow-zc",
            "title": "Sequence and Series ( Special Series ) | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #",
            "thumbnail": "https://i.ytimg.com/vi/5Sx2Mlow-zc/hqdefault.jpg",
            "duration": "1:29:10"
          },
          {
            "id": "4aPf-lHUkrc",
            "title": "Set and Relations Part 1 | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #",
            "thumbnail": "https://i.ytimg.com/vi/4aPf-lHUkrc/hqdefault.jpg",
            "duration": "1:32:24"
          },
          {
            "id": "g2CMqZRWkaY",
            "title": "NIMCET 2026 Practice Session Day 6 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/g2CMqZRWkaY/hqdefault.jpg",
            "duration": "46:05"
          },
          {
            "id": "jiFkPYcGEdQ",
            "title": "Sequence and Series (Geometric Progression ) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/jiFkPYcGEdQ/hqdefault.jpg",
            "duration": "1:12:59"
          },
          {
            "id": "saAp-xL9GMo",
            "title": "Weekly Revision Mathematics | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/saAp-xL9GMo/hqdefault.jpg",
            "duration": "1:12:58"
          },
          {
            "id": "WK6EBSN6OSk",
            "title": "Sequence and Series (A.M,G.M,H.M) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/WK6EBSN6OSk/hqdefault.jpg",
            "duration": "1:35:37"
          },
          {
            "id": "fo9YhWf2y4A",
            "title": "NIMCET 2026 Important PYQs Part 9 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/fo9YhWf2y4A/hqdefault.jpg",
            "duration": "51:05"
          },
          {
            "id": "0YZRGZt--mI",
            "title": "Set and Relations Part 2 | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #nimcetpreparation",
            "thumbnail": "https://i.ytimg.com/vi/0YZRGZt--mI/hqdefault.jpg",
            "duration": "1:20:21"
          },
          {
            "id": "e_CcizXfhMA",
            "title": "NIMCET 2026 | Arithmetic & Geometric Progressions (AP & GP) Part 2 | MCQ Series by Keshav Sir 🚀",
            "thumbnail": "https://i.ytimg.com/vi/e_CcizXfhMA/hqdefault.jpg",
            "duration": "1:10:37"
          },
          {
            "id": "j0WxVeSJJuQ",
            "title": "NIMCET 2026 Practice Session Day 7 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/j0WxVeSJJuQ/hqdefault.jpg",
            "duration": "45:57"
          },
          {
            "id": "4cEpOx1qsAs",
            "title": "NIMCET 2026 Relation and Types of Relations | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/4cEpOx1qsAs/hqdefault.jpg",
            "duration": "1:37:22"
          },
          {
            "id": "UYJL7AQGwtQ",
            "title": "NIMCET 2026 Practice Session Day 8 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/UYJL7AQGwtQ/hqdefault.jpg",
            "duration": "48:24"
          },
          {
            "id": "yvBXJYms71Y",
            "title": "NIMCET 2026 Practice Session Day 8 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/yvBXJYms71Y/hqdefault.jpg",
            "duration": "47:23"
          },
          {
            "id": "HU1dpbbmNEo",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 2 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/HU1dpbbmNEo/hqdefault.jpg",
            "duration": "1:21:47"
          },
          {
            "id": "y3O-638oLRo",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 3 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/y3O-638oLRo/hqdefault.jpg",
            "duration": "1:23:38"
          },
          {
            "id": "iGzmigRtW3U",
            "title": "NIMCET 2026 Practice Session Day 9 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/iGzmigRtW3U/hqdefault.jpg",
            "duration": "52:00"
          },
          {
            "id": "812KGM3a9qI",
            "title": "NIMCET 2026 | NIMCET MCQ Series: AP_GP_HP NIMCET PYQ Complete Discussion #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/812KGM3a9qI/hqdefault.jpg",
            "duration": "1:04:43"
          },
          {
            "id": "8E_wxv78YN4",
            "title": "NIMCET 2026 Practice Session Day 10 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/8E_wxv78YN4/hqdefault.jpg",
            "duration": "49:35"
          },
          {
            "id": "C8wCHuhRON0",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 4 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/C8wCHuhRON0/hqdefault.jpg",
            "duration": "1:07:24"
          },
          {
            "id": "yXjJ2vHX_7o",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Permutation and Combinations Part-1 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/yXjJ2vHX_7o/hqdefault.jpg",
            "duration": "1:07:26"
          },
          {
            "id": "BitvqDV1CSk",
            "title": "NIMCET 2026 Practice Session Day 11 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/BitvqDV1CSk/hqdefault.jpg",
            "duration": "51:53"
          },
          {
            "id": "5LthVP4gWTg",
            "title": "NIMCET 2026 English | 10 Questions + 10 Concepts | Kriti Ma’am | PW NIMCET #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/5LthVP4gWTg/hqdefault.jpg",
            "duration": "12:27"
          },
          {
            "id": "43uzQ6DszmI",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 5 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/43uzQ6DszmI/hqdefault.jpg",
            "duration": "1:04:18"
          },
          {
            "id": "8tsYCQykNdo",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 1 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/8tsYCQykNdo/hqdefault.jpg",
            "duration": "48:00"
          },
          {
            "id": "BN0c42diGmk",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 6 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/BN0c42diGmk/hqdefault.jpg",
            "duration": "1:04:30"
          },
          {
            "id": "Vr20Y2Ga6uk",
            "title": "NIMCET 2026 Practice Session Day 12 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/Vr20Y2Ga6uk/hqdefault.jpg",
            "duration": "47:02"
          },
          {
            "id": "Fl80CgBn32g",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 01 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Fl80CgBn32g/hqdefault.jpg",
            "duration": "1:05:57"
          },
          {
            "id": "4Zm-AZAZyRo",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 2 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/4Zm-AZAZyRo/hqdefault.jpg",
            "duration": "33:18"
          },
          {
            "id": "3pExKOnMG1Y",
            "title": "NIMCET 2026 | Binomial Theorem Part - 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/3pExKOnMG1Y/hqdefault.jpg",
            "duration": "1:02:24"
          },
          {
            "id": "7I1RdugMs0Q",
            "title": "NIMCET 2026 Practice Session Day 13 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/7I1RdugMs0Q/hqdefault.jpg",
            "duration": "49:42"
          },
          {
            "id": "R57jiqHCWms",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 3 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/R57jiqHCWms/hqdefault.jpg",
            "duration": "43:56"
          },
          {
            "id": "dolglmpL798",
            "title": "NIMCET 2026 | Binomial Theorem Part - 3 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/dolglmpL798/hqdefault.jpg",
            "duration": "1:04:14"
          },
          {
            "id": "i-uXtDUoVCw",
            "title": "NIMCET 2026 | Binomial Theorem Part - 4 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/i-uXtDUoVCw/hqdefault.jpg",
            "duration": "1:10:56"
          },
          {
            "id": "t3BcVN-GRmM",
            "title": "NIMCET 2026 | Matrices And Determinants | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/t3BcVN-GRmM/hqdefault.jpg",
            "duration": "1:07:12"
          },
          {
            "id": "58qLhKYwHxU",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 02 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/58qLhKYwHxU/hqdefault.jpg",
            "duration": "1:05:58"
          },
          {
            "id": "e_-KXIcP5LE",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 03 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/e_-KXIcP5LE/hqdefault.jpg",
            "duration": "39:33"
          },
          {
            "id": "GBRZavUn0PY",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 4 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/GBRZavUn0PY/hqdefault.jpg",
            "duration": "44:18"
          },
          {
            "id": "Yp9pXD0oe9Q",
            "title": "NIMCET 2026 | Matrices And Determinants Part 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/Yp9pXD0oe9Q/hqdefault.jpg",
            "duration": "1:02:29"
          },
          {
            "id": "mtnn0zKGy18",
            "title": "NIMCET 2026 Practice Session Day 15 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/mtnn0zKGy18/hqdefault.jpg",
            "duration": "47:20"
          },
          {
            "id": "ritXY_vU-c4",
            "title": "NIMCET 2026 | Matrices And Determinants Part 3 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/ritXY_vU-c4/hqdefault.jpg",
            "duration": "1:11:42"
          },
          {
            "id": "C7emfSbBxLY",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 5 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/C7emfSbBxLY/hqdefault.jpg",
            "duration": "46:14"
          },
          {
            "id": "hkhiwa-rh9g",
            "title": "NIMCET 2026 | Matrices And Determinants Part 4 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/hkhiwa-rh9g/hqdefault.jpg",
            "duration": "1:05:36"
          },
          {
            "id": "sVBn1lRtZPw",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 1 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/sVBn1lRtZPw/hqdefault.jpg",
            "duration": "1:26:58"
          },
          {
            "id": "D-SxTXiu9Bc",
            "title": "NIMCET 2026 | Determinants and Properties | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/D-SxTXiu9Bc/hqdefault.jpg",
            "duration": "1:03:41"
          },
          {
            "id": "T62bqnD8BK8",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 2 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/T62bqnD8BK8/hqdefault.jpg",
            "duration": "1:07:15"
          },
          {
            "id": "fp91Dc04WuQ",
            "title": "NIMCET 2026 Practice Session Day 16 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/fp91Dc04WuQ/hqdefault.jpg",
            "duration": "56:43"
          },
          {
            "id": "nLPHPakcYtQ",
            "title": "NIMCET 2026 | System of Linear Equation Part 1 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/nLPHPakcYtQ/hqdefault.jpg",
            "duration": "1:06:29"
          },
          {
            "id": "boACYK1xBrM",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 3 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/boACYK1xBrM/hqdefault.jpg",
            "duration": "57:11"
          },
          {
            "id": "TwdHr8BEDGw",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 6 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/TwdHr8BEDGw/hqdefault.jpg",
            "duration": "42:26"
          },
          {
            "id": "27zybzMdQ9M",
            "title": "NIMCET 2026 | System of Linear Equation Part 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/27zybzMdQ9M/hqdefault.jpg",
            "duration": "1:03:04"
          },
          {
            "id": "9ekDnWz4HMA",
            "title": "NIMCET 2026 Practice Session Day 17 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/9ekDnWz4HMA/hqdefault.jpg",
            "duration": "56:45"
          },
          {
            "id": "5txZs6uVudg",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 7 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/5txZs6uVudg/hqdefault.jpg",
            "duration": "38:33"
          },
          {
            "id": "JNvsVhUciKg",
            "title": "NIMCET 2026 | Trigonometric Ratio & Function Part 1 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/JNvsVhUciKg/hqdefault.jpg",
            "duration": "1:12:17"
          },
          {
            "id": "0IbLms13XJE",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 1 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/0IbLms13XJE/hqdefault.jpg",
            "duration": "49:26"
          },
          {
            "id": "x-VbCLZIpuc",
            "title": "NIMCET 2026 Practice Session Day 18 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/x-VbCLZIpuc/hqdefault.jpg",
            "duration": "55:02"
          },
          {
            "id": "UuNl8y9KBZs",
            "title": "NIMCET 2026 | Trigonometric Ratio & Function Part 2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/UuNl8y9KBZs/hqdefault.jpg",
            "duration": "2:11:29"
          },
          {
            "id": "kEP0l_YmoyE",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 2 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/kEP0l_YmoyE/hqdefault.jpg",
            "duration": "55:35"
          },
          {
            "id": "av8cjvBGasQ",
            "title": "NIMCET 2026 Practice Session Day 19 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/av8cjvBGasQ/hqdefault.jpg",
            "duration": "54:56"
          },
          {
            "id": "lYSsB4m_PTs",
            "title": "NIMCET 2026 | Trigonometry Equation Part -I | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/lYSsB4m_PTs/hqdefault.jpg",
            "duration": "1:03:20"
          },
          {
            "id": "nmiO7SjJ-6Y",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 3 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/nmiO7SjJ-6Y/hqdefault.jpg",
            "duration": "49:32"
          },
          {
            "id": "TzBPwgAZT8M",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 8 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/TzBPwgAZT8M/hqdefault.jpg",
            "duration": "48:34"
          },
          {
            "id": "y_cxLBfe3bA",
            "title": "NIMCET 2026 | Trigonometry Equation Part -2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/y_cxLBfe3bA/hqdefault.jpg",
            "duration": "1:01:37"
          },
          {
            "id": "Qiec_gIimTo",
            "title": "NIMCET 2026 Practice Session Day 20 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/Qiec_gIimTo/hqdefault.jpg",
            "duration": "55:13"
          },
          {
            "id": "-BiJwvEn0Gk",
            "title": "NIMCET 2026 | Trigonometry Equation Part - 3 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/-BiJwvEn0Gk/hqdefault.jpg",
            "duration": "1:09:27"
          },
          {
            "id": "rYu5Au1pKwE",
            "title": "NIMCET 2026 | Inverse Trigonometry Function Part - 1 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/rYu5Au1pKwE/hqdefault.jpg",
            "duration": "1:10:56"
          },
          {
            "id": "wk2XcmriXQ8",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 10 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/wk2XcmriXQ8/hqdefault.jpg",
            "duration": "51:33"
          },
          {
            "id": "u0WTXuxy5wI",
            "title": "NIMCET 2026 | Math's Revision Class | NIMCET 2026 LIVE | PW NIMCET #nimcet2026 #nimcetpreparation",
            "thumbnail": "https://i.ytimg.com/vi/u0WTXuxy5wI/hqdefault.jpg",
            "duration": "2:05:12"
          },
          {
            "id": "yzCubhhjzkk",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Static Concepts And PYQ | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/yzCubhhjzkk/hqdefault.jpg",
            "duration": "1:11:10"
          },
          {
            "id": "AOtwSdWNS4w",
            "title": "NIMCET 2026 Practice Session Day 21 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/AOtwSdWNS4w/hqdefault.jpg",
            "duration": "53:09"
          },
          {
            "id": "xUEKWiZMGQw",
            "title": "NIMCET 2026 | Inverse Trigonometry Function Part - 2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/xUEKWiZMGQw/hqdefault.jpg",
            "duration": "1:01:50"
          },
          {
            "id": "SJ-KIkYhmSk",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Static Concepts And PYQ Part 3 | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/SJ-KIkYhmSk/hqdefault.jpg",
            "duration": "1:07:50"
          },
          {
            "id": "y64FrWPIge0",
            "title": "NIMCET 2026 | Inverse Trigonometry Function PYQ & Problems NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/y64FrWPIge0/hqdefault.jpg",
            "duration": "1:04:24"
          },
          {
            "id": "kttrtUYtDQs",
            "title": "NIMCET 2026 | Introduction To Solution of Triangles | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/kttrtUYtDQs/hqdefault.jpg",
            "duration": "1:08:13"
          },
          {
            "id": "UlHuQrVjIc0",
            "title": "NIMCET 2026 | Complete Weekly Revision Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/UlHuQrVjIc0/hqdefault.jpg",
            "duration": "2:55:26"
          },
          {
            "id": "xA8JbYe0qtI",
            "title": "NIMCET 2026 | xSolution of Triangles Part-2 Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/xA8JbYe0qtI/hqdefault.jpg",
            "duration": "1:03:16"
          },
          {
            "id": "tzCFPTssSZc",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Set, relation Function Part 01 | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/tzCFPTssSZc/hqdefault.jpg",
            "duration": "1:06:40"
          },
          {
            "id": "sTkiRkA1qgE",
            "title": "Solutions Of Triangles | Mathematics | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/sTkiRkA1qgE/hqdefault.jpg",
            "duration": "1:02:01"
          },
          {
            "id": "cVuehI7LxaI",
            "title": "Set, Relation Function Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/cVuehI7LxaI/hqdefault.jpg",
            "duration": "50:40"
          },
          {
            "id": "WachL1hLg3Q",
            "title": "NIMCET 2026 | Height And Distance Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/WachL1hLg3Q/hqdefault.jpg",
            "duration": "1:03:37"
          },
          {
            "id": "oMfRmymBwXo",
            "title": "NIMCET 2026 Information Brochure Released 🚨 Important Update for Aspirants",
            "thumbnail": "https://i.ytimg.com/vi/oMfRmymBwXo/hqdefault.jpg",
            "duration": "34:33"
          },
          {
            "id": "wMr2jdeybV8",
            "title": "NIMCET 2026 | Height And Distance Part 2Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/wMr2jdeybV8/hqdefault.jpg",
            "duration": "1:10:10"
          },
          {
            "id": "yITdTyGq7Ww",
            "title": "NIMCET 2026 | Functions Of Calculus Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/yITdTyGq7Ww/hqdefault.jpg",
            "duration": "1:03:41"
          },
          {
            "id": "TvuSia9XTek",
            "title": "Quadratic Equation Part 01 | NIMCET 2026 | NIMCET MCQs SERIES | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/TvuSia9XTek/hqdefault.jpg",
            "duration": "1:13:12"
          },
          {
            "id": "dfWFh7yjVgU",
            "title": "NIMCET 2026 | Functions Of Calculus Part 2 Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/dfWFh7yjVgU/hqdefault.jpg",
            "duration": "1:06:20"
          },
          {
            "id": "AK9DqcMppzc",
            "title": "NIMCET 2026 | Functions Of Calculus One Shot Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/AK9DqcMppzc/hqdefault.jpg",
            "duration": "1:14:04"
          },
          {
            "id": "CGyUeZcH3SI",
            "title": "Introduction To Coordinate Geometry | NIMCET 2026 | Free Crash Course | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/CGyUeZcH3SI/hqdefault.jpg",
            "duration": "1:01:37"
          },
          {
            "id": "AuVrBt7e7zI",
            "title": "Set Theory Mathematics Part 1 | NIMCET 2026 | Free Crash Course | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/AuVrBt7e7zI/hqdefault.jpg",
            "duration": "1:22:45"
          },
          {
            "id": "BIrIZeuJw50",
            "title": "Various Forms of the Equation of a straight Line | NIMCET 2026 | Free Crash Course | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/BIrIZeuJw50/hqdefault.jpg",
            "duration": "1:25:18"
          },
          {
            "id": "uroptQPYMlw",
            "title": "Set Theory Mathematics Part 2 | NIMCET 2026 | Free Crash Course | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/uroptQPYMlw/hqdefault.jpg",
            "duration": "1:11:17"
          },
          {
            "id": "wA5J__xGrQE",
            "title": "Basics of Networking (The OSI MODEL 7 LAYERS ) | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/wA5J__xGrQE/hqdefault.jpg",
            "duration": "53:33"
          },
          {
            "id": "JR0iW9Vgt9g",
            "title": "Foot of Perpendicular & Image of a Point | NIMCET 2026 | Free Crash Course | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/JR0iW9Vgt9g/hqdefault.jpg",
            "duration": "1:22:00"
          },
          {
            "id": "W3Y3-Jhfpmc",
            "title": "NIMCET 2026 Preparation Strategy 💯 | How to Score 700+ Marks | Complete Roadmap 🚀",
            "thumbnail": "https://i.ytimg.com/vi/W3Y3-Jhfpmc/hqdefault.jpg",
            "duration": "20:21"
          },
          {
            "id": "MsfCgQFJgHc",
            "title": "Quadratic Equation part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/MsfCgQFJgHc/hqdefault.jpg",
            "duration": "1:07:48"
          },
          {
            "id": "zPfy1ouutw8",
            "title": "Quadratic Equation part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/zPfy1ouutw8/hqdefault.jpg",
            "duration": "1:03:50"
          },
          {
            "id": "cDZrjYeWFds",
            "title": "Understanding Of Important Networking Devices | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/cDZrjYeWFds/hqdefault.jpg",
            "duration": "48:02"
          },
          {
            "id": "q_prh8nfWQo",
            "title": "Vocabulary + PYQ | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/q_prh8nfWQo/hqdefault.jpg",
            "duration": "1:08:40"
          },
          {
            "id": "kyTH0acOr5w",
            "title": "NIMCET 2026 | How To Clear Nimcet Mock test In Just One Attemp With 100% Accuracy #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/kyTH0acOr5w/hqdefault.jpg",
            "duration": "20:37"
          },
          {
            "id": "2CAZYqnqKiU",
            "title": "Vocabulary + PYQ Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/2CAZYqnqKiU/hqdefault.jpg",
            "duration": "1:00:53"
          },
          {
            "id": "gXsqBM0t9wQ",
            "title": "Sequence & Series part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/gXsqBM0t9wQ/hqdefault.jpg",
            "duration": "1:03:37"
          },
          {
            "id": "9vE2UwkSnQ4",
            "title": "Binomial Theorem part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/9vE2UwkSnQ4/hqdefault.jpg",
            "duration": "1:03:07"
          },
          {
            "id": "o7AcmVrlUbQ",
            "title": "Definite Integration | Part 1 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/o7AcmVrlUbQ/hqdefault.jpg",
            "duration": "43:56"
          },
          {
            "id": "T2MUJn_llZQ",
            "title": "Types Of Online Threats + Questions | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/T2MUJn_llZQ/hqdefault.jpg",
            "duration": "52:20"
          },
          {
            "id": "SvtOD8GhjuE",
            "title": "Computer Hardware | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/SvtOD8GhjuE/hqdefault.jpg",
            "duration": "50:48"
          },
          {
            "id": "EH-Gu0fkTn0",
            "title": "Vocabulary + PYQ Part 3| NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/EH-Gu0fkTn0/hqdefault.jpg",
            "duration": "58:26"
          },
          {
            "id": "uVKaZ8_49sk",
            "title": "Binomial Theorem part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/uVKaZ8_49sk/hqdefault.jpg",
            "duration": "1:03:24"
          },
          {
            "id": "a-mH6c0dCnk",
            "title": "Permutations And Combinations part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/a-mH6c0dCnk/hqdefault.jpg",
            "duration": "1:04:55"
          },
          {
            "id": "M8eg6GaqXw4",
            "title": "Part Of Straight Line | Part 2 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/M8eg6GaqXw4/hqdefault.jpg",
            "duration": "1:01:17"
          },
          {
            "id": "WUnpaB0DRTU",
            "title": "Vocabulary + PYQ Part 4 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/WUnpaB0DRTU/hqdefault.jpg",
            "duration": "44:04"
          },
          {
            "id": "TmmyGFBmFDo",
            "title": "Number System & Conversions | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/TmmyGFBmFDo/hqdefault.jpg",
            "duration": "45:38"
          },
          {
            "id": "J_fvD-tMu0M",
            "title": "Common Sentence Error Questions | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/J_fvD-tMu0M/hqdefault.jpg",
            "duration": "48:01"
          },
          {
            "id": "Ik0mMXWUuZc",
            "title": "Part Of Straight PYQ | Part 2 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/Ik0mMXWUuZc/hqdefault.jpg",
            "duration": "1:00:34"
          },
          {
            "id": "2-KKmbPCrj4",
            "title": "Computer Arithmetic And Data Representation | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/2-KKmbPCrj4/hqdefault.jpg",
            "duration": "48:49"
          },
          {
            "id": "xMEX2l4ec4E",
            "title": "Different Forms Of The Equations of A Circle | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/xMEX2l4ec4E/hqdefault.jpg",
            "duration": "56:42"
          },
          {
            "id": "OO1GuYlu-Ws",
            "title": "Tangent of a Circle, Normal To A Circle At A Given Point | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/OO1GuYlu-Ws/hqdefault.jpg",
            "duration": "54:09"
          },
          {
            "id": "DpNJSvwb6Po",
            "title": "Part Of Speech Pronoun | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/DpNJSvwb6Po/hqdefault.jpg",
            "duration": "55:22"
          },
          {
            "id": "5Arr0uW_Q1c",
            "title": "Director circle and Equation, Intersection of two circles, Radical axis | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/5Arr0uW_Q1c/hqdefault.jpg",
            "duration": "57:42"
          },
          {
            "id": "HWrurBS3IPQ",
            "title": "Computer Memories In One Shot | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/HWrurBS3IPQ/hqdefault.jpg",
            "duration": "49:19"
          },
          {
            "id": "XKUfQBvAzo4",
            "title": "Part Of Speech Adjective | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/XKUfQBvAzo4/hqdefault.jpg",
            "duration": "57:14"
          },
          {
            "id": "CWtRO-XprYc",
            "title": "Tangents & Normal to General Circle, Chords of A Circle | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/CWtRO-XprYc/hqdefault.jpg",
            "duration": "50:47"
          },
          {
            "id": "Du1EsLdiPDU",
            "title": "Common Sentence Error Question | NIMCET 2026 | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/Du1EsLdiPDU/hqdefault.jpg",
            "duration": "47:19"
          },
          {
            "id": "-_JFAWiKCWI",
            "title": "How to Score 40/40 in Grammar? 📚 Complete Strategy for NIMCET Exams | Grammar Tips #nimcet2026 #mca",
            "thumbnail": "https://i.ytimg.com/vi/-_JFAWiKCWI/hqdefault.jpg",
            "duration": "10:30"
          },
          {
            "id": "VSKknJ3cmR8",
            "title": "Number,Length & Equations of Common Tangents | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/VSKknJ3cmR8/hqdefault.jpg",
            "duration": "44:20"
          },
          {
            "id": "yE_eBG6kWe8",
            "title": "Family of Circles-Case-4 to 5, Angle, 2 Circles, Orthogonal Circles | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/yE_eBG6kWe8/hqdefault.jpg",
            "duration": "39:34"
          },
          {
            "id": "zG0AmKEra3I",
            "title": "NIMCET 2026 PYQ Of English | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/zG0AmKEra3I/hqdefault.jpg",
            "duration": "54:48"
          },
          {
            "id": "7nkwzcgLjTU",
            "title": "Boolean Algebra In One Shot | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/7nkwzcgLjTU/hqdefault.jpg",
            "duration": "41:21"
          },
          {
            "id": "Wb0kKfNQUS8",
            "title": "K-map Simplification | NIMCET 2026 | Free Crash Course | BY Puneet Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/Wb0kKfNQUS8/hqdefault.jpg",
            "duration": "44:26"
          },
          {
            "id": "3a2-b65MIY4",
            "title": "NIMCET 2026 PYQ Of English | NIMCET MCQs SERIES | | BY Kriti Ma'am",
            "thumbnail": "https://i.ytimg.com/vi/3a2-b65MIY4/hqdefault.jpg",
            "duration": "1:01:22"
          },
          {
            "id": "8SttwWTIMdY",
            "title": "NIMCET 2026 Preparation Starts Here 💯 | Free Countdown Series Launch",
            "thumbnail": "https://i.ytimg.com/vi/8SttwWTIMdY/hqdefault.jpg",
            "duration": "35:09"
          }
        ]
      },
      {
        "id": "PLw6nNovS7OMmR6bRxWuTMHuQTGLXf8_Z6",
        "title": "Mathematics",
        "thumbnail": "https://i.ytimg.com/vi/uljWSHAqX6w/hqdefault.jpg",
        "videoCount": 63,
        "videos": [
          {
            "id": "uljWSHAqX6w",
            "title": "Basic Mathematics (Inequalities) Part 1 | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/uljWSHAqX6w/hqdefault.jpg",
            "duration": "1:30:45"
          },
          {
            "id": "5j_ZbmU7eIc",
            "title": "Quadratic Equation Part-I | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/5j_ZbmU7eIc/hqdefault.jpg",
            "duration": "1:35:16"
          },
          {
            "id": "RI_ekLfnlXE",
            "title": "Quadratic Equation Part- 2 | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/RI_ekLfnlXE/hqdefault.jpg",
            "duration": "1:37:32"
          },
          {
            "id": "E-qrt0wozkQ",
            "title": "Quadratic Equation Location of Roots | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/E-qrt0wozkQ/hqdefault.jpg",
            "duration": "1:18:22"
          },
          {
            "id": "58Z5CyTy5zo",
            "title": "Sequence and Series (Arithmetic Progression) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/58Z5CyTy5zo/hqdefault.jpg",
            "duration": "1:14:05"
          },
          {
            "id": "5Sx2Mlow-zc",
            "title": "Sequence and Series ( Special Series ) | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #",
            "thumbnail": "https://i.ytimg.com/vi/5Sx2Mlow-zc/hqdefault.jpg",
            "duration": "1:29:10"
          },
          {
            "id": "4aPf-lHUkrc",
            "title": "Set and Relations Part 1 | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #",
            "thumbnail": "https://i.ytimg.com/vi/4aPf-lHUkrc/hqdefault.jpg",
            "duration": "1:32:24"
          },
          {
            "id": "Tq_O2bL_-X0",
            "title": "Basic Mathematics (Inequalities) Part 2 | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Tq_O2bL_-X0/hqdefault.jpg",
            "duration": "1:33:10"
          },
          {
            "id": "zXsEVCFT0-4",
            "title": "Basic Mathematics (Logarithmic & Exponential Function) | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/zXsEVCFT0-4/hqdefault.jpg",
            "duration": "1:36:38"
          },
          {
            "id": "jiFkPYcGEdQ",
            "title": "Sequence and Series (Geometric Progression ) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/jiFkPYcGEdQ/hqdefault.jpg",
            "duration": "1:12:59"
          },
          {
            "id": "saAp-xL9GMo",
            "title": "Weekly Revision Mathematics | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/saAp-xL9GMo/hqdefault.jpg",
            "duration": "1:12:58"
          },
          {
            "id": "WK6EBSN6OSk",
            "title": "Sequence and Series (A.M,G.M,H.M) | NIMCET 2026 | Mathematics #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/WK6EBSN6OSk/hqdefault.jpg",
            "duration": "1:35:37"
          },
          {
            "id": "0YZRGZt--mI",
            "title": "Set and Relations Part 2 | NIMCET 2026 | Mathematics #nimcet #nimcet2026 #nimcetpreparation",
            "thumbnail": "https://i.ytimg.com/vi/0YZRGZt--mI/hqdefault.jpg",
            "duration": "1:20:21"
          },
          {
            "id": "4cEpOx1qsAs",
            "title": "NIMCET 2026 Relation and Types of Relations | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/4cEpOx1qsAs/hqdefault.jpg",
            "duration": "1:37:22"
          },
          {
            "id": "HU1dpbbmNEo",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 2 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/HU1dpbbmNEo/hqdefault.jpg",
            "duration": "1:21:47"
          },
          {
            "id": "y3O-638oLRo",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 3 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/y3O-638oLRo/hqdefault.jpg",
            "duration": "1:23:38"
          },
          {
            "id": "C8wCHuhRON0",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 4 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/C8wCHuhRON0/hqdefault.jpg",
            "duration": "1:07:24"
          },
          {
            "id": "43uzQ6DszmI",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 5 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/43uzQ6DszmI/hqdefault.jpg",
            "duration": "1:04:18"
          },
          {
            "id": "BN0c42diGmk",
            "title": "NIMCET 2026 | Permutation and Combinations Part- 6 NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/BN0c42diGmk/hqdefault.jpg",
            "duration": "1:04:30"
          },
          {
            "id": "3pExKOnMG1Y",
            "title": "NIMCET 2026 | Binomial Theorem Part - 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/3pExKOnMG1Y/hqdefault.jpg",
            "duration": "1:02:24"
          },
          {
            "id": "dolglmpL798",
            "title": "NIMCET 2026 | Binomial Theorem Part - 3 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/dolglmpL798/hqdefault.jpg",
            "duration": "1:04:14"
          },
          {
            "id": "i-uXtDUoVCw",
            "title": "NIMCET 2026 | Binomial Theorem Part - 4 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/i-uXtDUoVCw/hqdefault.jpg",
            "duration": "1:10:56"
          },
          {
            "id": "t3BcVN-GRmM",
            "title": "NIMCET 2026 | Matrices And Determinants | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/t3BcVN-GRmM/hqdefault.jpg",
            "duration": "1:07:12"
          },
          {
            "id": "Yp9pXD0oe9Q",
            "title": "NIMCET 2026 | Matrices And Determinants Part 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/Yp9pXD0oe9Q/hqdefault.jpg",
            "duration": "1:02:29"
          },
          {
            "id": "ritXY_vU-c4",
            "title": "NIMCET 2026 | Matrices And Determinants Part 3 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/ritXY_vU-c4/hqdefault.jpg",
            "duration": "1:11:42"
          },
          {
            "id": "hkhiwa-rh9g",
            "title": "NIMCET 2026 | Matrices And Determinants Part 4 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/hkhiwa-rh9g/hqdefault.jpg",
            "duration": "1:05:36"
          },
          {
            "id": "D-SxTXiu9Bc",
            "title": "NIMCET 2026 | Determinants and Properties | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/D-SxTXiu9Bc/hqdefault.jpg",
            "duration": "1:03:41"
          },
          {
            "id": "nLPHPakcYtQ",
            "title": "NIMCET 2026 | System of Linear Equation Part 1 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/nLPHPakcYtQ/hqdefault.jpg",
            "duration": "1:06:29"
          },
          {
            "id": "27zybzMdQ9M",
            "title": "NIMCET 2026 | System of Linear Equation Part 2 | NIMCET 2026 Preparation #nimcet2026 #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/27zybzMdQ9M/hqdefault.jpg",
            "duration": "1:03:04"
          },
          {
            "id": "JNvsVhUciKg",
            "title": "NIMCET 2026 | Trigonometric Ratio & Function Part 1 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/JNvsVhUciKg/hqdefault.jpg",
            "duration": "1:12:17"
          },
          {
            "id": "UuNl8y9KBZs",
            "title": "NIMCET 2026 | Trigonometric Ratio & Function Part 2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/UuNl8y9KBZs/hqdefault.jpg",
            "duration": "2:11:29"
          },
          {
            "id": "lYSsB4m_PTs",
            "title": "NIMCET 2026 | Trigonometry Equation Part -I | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/lYSsB4m_PTs/hqdefault.jpg",
            "duration": "1:03:20"
          },
          {
            "id": "y_cxLBfe3bA",
            "title": "NIMCET 2026 | Trigonometry Equation Part -2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/y_cxLBfe3bA/hqdefault.jpg",
            "duration": "1:01:37"
          },
          {
            "id": "-BiJwvEn0Gk",
            "title": "NIMCET 2026 | Trigonometry Equation Part - 3 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/-BiJwvEn0Gk/hqdefault.jpg",
            "duration": "1:09:27"
          },
          {
            "id": "rYu5Au1pKwE",
            "title": "NIMCET 2026 | Inverse Trigonometry Function Part - 1 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/rYu5Au1pKwE/hqdefault.jpg",
            "duration": "1:10:56"
          },
          {
            "id": "u0WTXuxy5wI",
            "title": "NIMCET 2026 | Math's Revision Class | NIMCET 2026 LIVE | PW NIMCET #nimcet2026 #nimcetpreparation",
            "thumbnail": "https://i.ytimg.com/vi/u0WTXuxy5wI/hqdefault.jpg",
            "duration": "2:05:12"
          },
          {
            "id": "xUEKWiZMGQw",
            "title": "NIMCET 2026 | Inverse Trigonometry Function Part - 2 | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/xUEKWiZMGQw/hqdefault.jpg",
            "duration": "1:01:50"
          },
          {
            "id": "y64FrWPIge0",
            "title": "NIMCET 2026 | Inverse Trigonometry Function PYQ & Problems NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/y64FrWPIge0/hqdefault.jpg",
            "duration": "1:04:24"
          },
          {
            "id": "kttrtUYtDQs",
            "title": "NIMCET 2026 | Introduction To Solution of Triangles | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/kttrtUYtDQs/hqdefault.jpg",
            "duration": "1:08:13"
          },
          {
            "id": "UlHuQrVjIc0",
            "title": "NIMCET 2026 | Complete Weekly Revision Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/UlHuQrVjIc0/hqdefault.jpg",
            "duration": "2:55:26"
          },
          {
            "id": "xA8JbYe0qtI",
            "title": "NIMCET 2026 | xSolution of Triangles Part-2 Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/xA8JbYe0qtI/hqdefault.jpg",
            "duration": "1:03:16"
          },
          {
            "id": "sTkiRkA1qgE",
            "title": "Solutions Of Triangles | Mathematics | NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/sTkiRkA1qgE/hqdefault.jpg",
            "duration": "1:02:01"
          },
          {
            "id": "WachL1hLg3Q",
            "title": "NIMCET 2026 | Height And Distance Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/WachL1hLg3Q/hqdefault.jpg",
            "duration": "1:03:37"
          },
          {
            "id": "wMr2jdeybV8",
            "title": "NIMCET 2026 | Height And Distance Part 2Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/wMr2jdeybV8/hqdefault.jpg",
            "duration": "1:10:10"
          },
          {
            "id": "yITdTyGq7Ww",
            "title": "NIMCET 2026 | Functions Of Calculus Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/yITdTyGq7Ww/hqdefault.jpg",
            "duration": "1:03:41"
          },
          {
            "id": "dfWFh7yjVgU",
            "title": "NIMCET 2026 | Functions Of Calculus Part 2 Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/dfWFh7yjVgU/hqdefault.jpg",
            "duration": "1:06:20"
          },
          {
            "id": "AK9DqcMppzc",
            "title": "NIMCET 2026 | Functions Of Calculus One Shot Mathematics NIMCET 2026 Preparation",
            "thumbnail": "https://i.ytimg.com/vi/AK9DqcMppzc/hqdefault.jpg",
            "duration": "1:14:04"
          },
          {
            "id": "AuVrBt7e7zI",
            "title": "Set Theory Mathematics Part 1 | NIMCET 2026 | Free Crash Course | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/AuVrBt7e7zI/hqdefault.jpg",
            "duration": "1:22:45"
          },
          {
            "id": "uroptQPYMlw",
            "title": "Set Theory Mathematics Part 2 | NIMCET 2026 | Free Crash Course | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/uroptQPYMlw/hqdefault.jpg",
            "duration": "1:11:17"
          },
          {
            "id": "JuCb8PkH3vg",
            "title": "Probability Part 1| NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/JuCb8PkH3vg/hqdefault.jpg",
            "duration": "1:30:18"
          },
          {
            "id": "5b0iI343YIA",
            "title": "Probability Part 3 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/5b0iI343YIA/hqdefault.jpg",
            "duration": "1:20:34"
          },
          {
            "id": "pTcToAL69xA",
            "title": "Statistics Part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/pTcToAL69xA/hqdefault.jpg",
            "duration": "1:06:08"
          },
          {
            "id": "NWFR8XC7iBk",
            "title": "#Statistics Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/NWFR8XC7iBk/hqdefault.jpg",
            "duration": "1:06:07"
          },
          {
            "id": "BcoOLY2s83c",
            "title": "Matrics And Determinants Part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/BcoOLY2s83c/hqdefault.jpg",
            "duration": "1:11:01"
          },
          {
            "id": "2X_p3OUK3fE",
            "title": "Matrics And Determinants Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/2X_p3OUK3fE/hqdefault.jpg",
            "duration": "1:03:35"
          },
          {
            "id": "ECK8Tgzqcw0",
            "title": "Matrics And Determinants Part 3 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/ECK8Tgzqcw0/hqdefault.jpg",
            "duration": "1:07:58"
          },
          {
            "id": "CcGaT4ghOuA",
            "title": "LIMIT, CONTINUITY & DIFFERENTIABILITY 🔥 One Shot | NIMCET 2026 | MCQs + PYQs + Theory",
            "thumbnail": "https://i.ytimg.com/vi/CcGaT4ghOuA/hqdefault.jpg",
            "duration": "3:05:43"
          },
          {
            "id": "tj4gLYOdT9g",
            "title": "LIMIT, CONTINUITY & DIFFERENTIABILITY 🔥 One Shot Part 2 | NIMCET 2026 | MCQs + PYQs + Theory",
            "thumbnail": "https://i.ytimg.com/vi/tj4gLYOdT9g/hqdefault.jpg",
            "duration": "1:28:46"
          },
          {
            "id": "SlRxKYjUJTU",
            "title": "Trigonometric Ratios Part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/SlRxKYjUJTU/hqdefault.jpg",
            "duration": "1:02:34"
          },
          {
            "id": "6VQinXrMCUg",
            "title": "Applications Of Derivatives & Methods In One Shot | NIMCET 2026 | NIMCET MCQs\\Pyq & Theory",
            "thumbnail": "https://i.ytimg.com/vi/6VQinXrMCUg/hqdefault.jpg",
            "duration": "2:59:49"
          },
          {
            "id": "h2ywVBrSg1o",
            "title": "Trigonometric Ratios Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/h2ywVBrSg1o/hqdefault.jpg",
            "duration": "55:27"
          },
          {
            "id": "6i65wiGAOHo",
            "title": "Trigonometric Equation Part 1 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/6i65wiGAOHo/hqdefault.jpg",
            "duration": "1:02:39"
          },
          {
            "id": "UsiBXPXw9Sw",
            "title": "Trigonometric Equation Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY Shashank Sir",
            "thumbnail": "https://i.ytimg.com/vi/UsiBXPXw9Sw/hqdefault.jpg",
            "duration": "1:04:46"
          }
        ]
      },
      {
        "id": "PLw6nNovS7OMmI7NibU6rKcDBNTnI6oS_2",
        "title": "Quantitative Aptitude",
        "thumbnail": "https://i.ytimg.com/vi/DsCc8A8GmdM/hqdefault.jpg",
        "videoCount": 27,
        "videos": [
          {
            "id": "DsCc8A8GmdM",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/DsCc8A8GmdM/hqdefault.jpg",
            "duration": "41:58"
          },
          {
            "id": "CUPCOG05nt8",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/CUPCOG05nt8/hqdefault.jpg",
            "duration": "45:47"
          },
          {
            "id": "8U2qqcvi4oM",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/8U2qqcvi4oM/hqdefault.jpg",
            "duration": "44:04"
          },
          {
            "id": "JP3ARHfg4_g",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/JP3ARHfg4_g/hqdefault.jpg",
            "duration": "39:47"
          },
          {
            "id": "wMOcOZ6q5a4",
            "title": "NIMCET 2026 Important PYQs | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/wMOcOZ6q5a4/hqdefault.jpg",
            "duration": "36:21"
          },
          {
            "id": "ohkCClZbVcg",
            "title": "NIMCET 2026 Revision Mix Bag | Part 2| Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/ohkCClZbVcg/hqdefault.jpg",
            "duration": "38:17"
          },
          {
            "id": "khA3Po5u2Hs",
            "title": "NIMCET 2026 Number System | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/khA3Po5u2Hs/hqdefault.jpg",
            "duration": "56:00"
          },
          {
            "id": "tKwKzE9mEx8",
            "title": "NIMCET 2026 Lines, Angles & Triangles | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/tKwKzE9mEx8/hqdefault.jpg",
            "duration": "1:02:25"
          },
          {
            "id": "L1XSJroxtVo",
            "title": "NIMCET 2026 Quadrilateral, Polygon, Mensuration | Quantitative Aptitude | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/L1XSJroxtVo/hqdefault.jpg",
            "duration": "57:48"
          },
          {
            "id": "qsEtCbAK7-Y",
            "title": "NIMCET 2026 Permutations and Combinations (P&C) | Quantitative Aptitude | NIMCET 2026 | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/qsEtCbAK7-Y/hqdefault.jpg",
            "duration": "1:01:31"
          },
          {
            "id": "kL1_tI7gUxQ",
            "title": "NIMCET 2026 NUMBER SERIES | Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/kL1_tI7gUxQ/hqdefault.jpg",
            "duration": "48:47"
          },
          {
            "id": "XX2ScDRv29M",
            "title": "NIMCET 2026 Probability | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #probability #norcet",
            "thumbnail": "https://i.ytimg.com/vi/XX2ScDRv29M/hqdefault.jpg",
            "duration": "57:57"
          },
          {
            "id": "yg4prTRgWlk",
            "title": "NIMCET 2026 Ratio & Percentage | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #norcet",
            "thumbnail": "https://i.ytimg.com/vi/yg4prTRgWlk/hqdefault.jpg",
            "duration": "58:26"
          },
          {
            "id": "BIraJ_nfEx0",
            "title": "NIMCET 2026 Ratio & Percentage| Part 2 | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #norcet",
            "thumbnail": "https://i.ytimg.com/vi/BIraJ_nfEx0/hqdefault.jpg",
            "duration": "53:44"
          },
          {
            "id": "srApYzZbdZ8",
            "title": "NIMCET 2026 Ratio & Proportion revision | Quantitative Aptitude | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/srApYzZbdZ8/hqdefault.jpg",
            "duration": "53:47"
          },
          {
            "id": "2uPJXykPvOA",
            "title": "NIMCET 2026 Important PYQs | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/2uPJXykPvOA/hqdefault.jpg",
            "duration": "42:22"
          },
          {
            "id": "QFgAhuLlDWk",
            "title": "NIMCET 2026 Important PYQs | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/QFgAhuLlDWk/hqdefault.jpg",
            "duration": "43:39"
          },
          {
            "id": "yh_ilqIJlAQ",
            "title": "NIMCET 2026 Important PYQs Part 8 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/yh_ilqIJlAQ/hqdefault.jpg",
            "duration": "54:08"
          },
          {
            "id": "fo9YhWf2y4A",
            "title": "NIMCET 2026 Important PYQs Part 9 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/fo9YhWf2y4A/hqdefault.jpg",
            "duration": "51:05"
          },
          {
            "id": "4Zm-AZAZyRo",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 2 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/4Zm-AZAZyRo/hqdefault.jpg",
            "duration": "33:18"
          },
          {
            "id": "R57jiqHCWms",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 3 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/R57jiqHCWms/hqdefault.jpg",
            "duration": "43:56"
          },
          {
            "id": "GBRZavUn0PY",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 4 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/GBRZavUn0PY/hqdefault.jpg",
            "duration": "44:18"
          },
          {
            "id": "C7emfSbBxLY",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 5 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/C7emfSbBxLY/hqdefault.jpg",
            "duration": "46:14"
          },
          {
            "id": "TwdHr8BEDGw",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 6 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/TwdHr8BEDGw/hqdefault.jpg",
            "duration": "42:26"
          },
          {
            "id": "5txZs6uVudg",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 7 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/5txZs6uVudg/hqdefault.jpg",
            "duration": "38:33"
          },
          {
            "id": "TzBPwgAZT8M",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 8 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/TzBPwgAZT8M/hqdefault.jpg",
            "duration": "48:34"
          },
          {
            "id": "wk2XcmriXQ8",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 10 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/wk2XcmriXQ8/hqdefault.jpg",
            "duration": "51:33"
          }
        ]
      },
      {
        "id": "PLw6nNovS7OMlaCoNuaDmHrAIYc0V3l_4-",
        "title": "Logical Reasoning",
        "thumbnail": "https://i.ytimg.com/vi/cyjO_zY589s/hqdefault.jpg",
        "videoCount": 39,
        "videos": [
          {
            "id": "cyjO_zY589s",
            "title": "NIMCET 2026 Statement Based Questions part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/cyjO_zY589s/hqdefault.jpg",
            "duration": "42:10"
          },
          {
            "id": "zMaYDjreggg",
            "title": "NIMCET 2026 Alphanumeric Series | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/zMaYDjreggg/hqdefault.jpg",
            "duration": "47:34"
          },
          {
            "id": "eyWvqqdqsAA",
            "title": "NIMCET 2026 INEQUALITY | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/eyWvqqdqsAA/hqdefault.jpg",
            "duration": "45:06"
          },
          {
            "id": "OSTQX0HYQ3s",
            "title": "NIMCET 2026 Counting of figures | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/OSTQX0HYQ3s/hqdefault.jpg",
            "duration": "49:20"
          },
          {
            "id": "sRXw80EYro4",
            "title": "NIMCET 2026 Data Sufficiency | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/sRXw80EYro4/hqdefault.jpg",
            "duration": "43:28"
          },
          {
            "id": "nzhS9tkD-iU",
            "title": "NIMCET 2026 Blood Relations | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/nzhS9tkD-iU/hqdefault.jpg",
            "duration": "38:49"
          },
          {
            "id": "2M7H5U03z5A",
            "title": "NIMCET 2026 Blood Relations | Part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/2M7H5U03z5A/hqdefault.jpg",
            "duration": "45:35"
          },
          {
            "id": "OSesyX_G8d0",
            "title": "NIMCET 2026 Syllogism | Class 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/OSesyX_G8d0/hqdefault.jpg",
            "duration": "46:49"
          },
          {
            "id": "fLhZYem351c",
            "title": "NIMCET 2026 Syllogism | Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/fLhZYem351c/hqdefault.jpg",
            "duration": "47:34"
          },
          {
            "id": "mYer3oe1MXQ",
            "title": "NIMCET 2026 SEQUENCING | Class 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/mYer3oe1MXQ/hqdefault.jpg",
            "duration": "43:31"
          },
          {
            "id": "-iSW41er49Q",
            "title": "NIMCET 2026 ALPHABET SERIES | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/-iSW41er49Q/hqdefault.jpg",
            "duration": "49:34"
          },
          {
            "id": "Ge9ejhevNr8",
            "title": "NIMCET 2026 DIRECTION TEST | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Ge9ejhevNr8/hqdefault.jpg",
            "duration": "54:05"
          },
          {
            "id": "pMRBmC-NjNw",
            "title": "NIMCET 2026 Logical Reasoning Weekly Test | Live Quiz & Discussion | PW NIMCET #nimcet #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/pMRBmC-NjNw/hqdefault.jpg",
            "duration": "52:48"
          },
          {
            "id": "DbvaIHgdb1g",
            "title": "NIMCET 2026 Analogy | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/DbvaIHgdb1g/hqdefault.jpg",
            "duration": "45:59"
          },
          {
            "id": "UeU-oxrVi-8",
            "title": "NIMCET 2026 Calendar | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/UeU-oxrVi-8/hqdefault.jpg",
            "duration": "46:03"
          },
          {
            "id": "rBhrkZdsW_8",
            "title": "NIMCET 2026 Non Verbal Class 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/rBhrkZdsW_8/hqdefault.jpg",
            "duration": "58:58"
          },
          {
            "id": "BKj0vsnej9c",
            "title": "NIMCET 2026 Practice session part 1 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/BKj0vsnej9c/hqdefault.jpg",
            "duration": "47:31"
          },
          {
            "id": "_R_VgzmX4y4",
            "title": "NIMCET 2026 Practice Session Part 2 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/_R_VgzmX4y4/hqdefault.jpg",
            "duration": "46:36"
          },
          {
            "id": "b6lM_WG6dGk",
            "title": "NIMCET 2026 Important PYQs Part 7 | NIMCET Important PYQs | NIMCET 2026 | PW NIMCET #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/b6lM_WG6dGk/hqdefault.jpg",
            "duration": "41:18"
          },
          {
            "id": "XbGT84jWFiQ",
            "title": "NIMCET 2026 Practice Session Day 3 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/XbGT84jWFiQ/hqdefault.jpg",
            "duration": "47:55"
          },
          {
            "id": "XK42Lq9Wvy4",
            "title": "NIMCET 2026 Practice Session Day 4 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/XK42Lq9Wvy4/hqdefault.jpg",
            "duration": "48:19"
          },
          {
            "id": "pJ-PfDMpMKg",
            "title": "NIMCET 2026 Practice Session Day 5 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/pJ-PfDMpMKg/hqdefault.jpg",
            "duration": "50:10"
          },
          {
            "id": "g2CMqZRWkaY",
            "title": "NIMCET 2026 Practice Session Day 6 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/g2CMqZRWkaY/hqdefault.jpg",
            "duration": "46:05"
          },
          {
            "id": "j0WxVeSJJuQ",
            "title": "NIMCET 2026 Practice Session Day 7 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/j0WxVeSJJuQ/hqdefault.jpg",
            "duration": "45:57"
          },
          {
            "id": "UYJL7AQGwtQ",
            "title": "NIMCET 2026 Practice Session Day 8 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/UYJL7AQGwtQ/hqdefault.jpg",
            "duration": "48:24"
          },
          {
            "id": "yvBXJYms71Y",
            "title": "NIMCET 2026 Practice Session Day 8 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/yvBXJYms71Y/hqdefault.jpg",
            "duration": "47:23"
          },
          {
            "id": "iGzmigRtW3U",
            "title": "NIMCET 2026 Practice Session Day 9 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/iGzmigRtW3U/hqdefault.jpg",
            "duration": "52:00"
          },
          {
            "id": "8E_wxv78YN4",
            "title": "NIMCET 2026 Practice Session Day 10 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/8E_wxv78YN4/hqdefault.jpg",
            "duration": "49:35"
          },
          {
            "id": "BitvqDV1CSk",
            "title": "NIMCET 2026 Practice Session Day 11 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/BitvqDV1CSk/hqdefault.jpg",
            "duration": "51:53"
          },
          {
            "id": "8tsYCQykNdo",
            "title": "IMPORTANT QUESTIONS for NIMCET 2026 | Quantitative Aptitude | Day 1 | By Parth Sir",
            "thumbnail": "https://i.ytimg.com/vi/8tsYCQykNdo/hqdefault.jpg",
            "duration": "48:00"
          },
          {
            "id": "Vr20Y2Ga6uk",
            "title": "NIMCET 2026 Practice Session Day 12 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/Vr20Y2Ga6uk/hqdefault.jpg",
            "duration": "47:02"
          },
          {
            "id": "7I1RdugMs0Q",
            "title": "NIMCET 2026 Practice Session Day 13 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/7I1RdugMs0Q/hqdefault.jpg",
            "duration": "49:42"
          },
          {
            "id": "mtnn0zKGy18",
            "title": "NIMCET 2026 Practice Session Day 15 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/mtnn0zKGy18/hqdefault.jpg",
            "duration": "47:20"
          },
          {
            "id": "fp91Dc04WuQ",
            "title": "NIMCET 2026 Practice Session Day 16 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/fp91Dc04WuQ/hqdefault.jpg",
            "duration": "56:43"
          },
          {
            "id": "9ekDnWz4HMA",
            "title": "NIMCET 2026 Practice Session Day 17 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/9ekDnWz4HMA/hqdefault.jpg",
            "duration": "56:45"
          },
          {
            "id": "x-VbCLZIpuc",
            "title": "NIMCET 2026 Practice Session Day 18 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/x-VbCLZIpuc/hqdefault.jpg",
            "duration": "55:02"
          },
          {
            "id": "av8cjvBGasQ",
            "title": "NIMCET 2026 Practice Session Day 19 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/av8cjvBGasQ/hqdefault.jpg",
            "duration": "54:56"
          },
          {
            "id": "Qiec_gIimTo",
            "title": "NIMCET 2026 Practice Session Day 20 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/Qiec_gIimTo/hqdefault.jpg",
            "duration": "55:13"
          },
          {
            "id": "AOtwSdWNS4w",
            "title": "NIMCET 2026 Practice Session Day 21 | Logical Reasoning | NIMCET 2026 | PW NIMCET #pwnimcet",
            "thumbnail": "https://i.ytimg.com/vi/AOtwSdWNS4w/hqdefault.jpg",
            "duration": "53:09"
          }
        ]
      },
      {
        "id": "PLw6nNovS7OMkNMzRS6Q0ZLdyDg55I8PKy",
        "title": "Mathematics by Keshav Sir",
        "thumbnail": "https://i.ytimg.com/vi/HfmQjzqM6WI/hqdefault.jpg",
        "videoCount": 46,
        "videos": [
          {
            "id": "HfmQjzqM6WI",
            "title": "Indefinite Integration 01: Basics & Reverse Differentiation | NIMCET 2026 | Mathematics #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/HfmQjzqM6WI/hqdefault.jpg",
            "duration": "51:09"
          },
          {
            "id": "4QBjnBW6vTE",
            "title": "Height & Distance part 2 | NIMCET 2026 Question Practice Session | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/4QBjnBW6vTE/hqdefault.jpg",
            "duration": "52:31"
          },
          {
            "id": "vUoZbxZfidQ",
            "title": "Height & Distance | NIMCET 2026 Question Practice Session | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/vUoZbxZfidQ/hqdefault.jpg",
            "duration": "44:19"
          },
          {
            "id": "hv6Ca4ntq7I",
            "title": "Nimcet 2026 TRIGONOMETRIC RATIO| PART 2 | Mathematics | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/hv6Ca4ntq7I/hqdefault.jpg",
            "duration": "55:01"
          },
          {
            "id": "PFYmwyvdCr0",
            "title": "NIMCET 2026 | Permutation And Combination | Mathematics | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/PFYmwyvdCr0/hqdefault.jpg",
            "duration": "48:39"
          },
          {
            "id": "wIC-gNk2l1k",
            "title": "👉 NIMCET 2026 | Factorial Notation & Theorem of Permutation | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/wIC-gNk2l1k/hqdefault.jpg",
            "duration": "52:07"
          },
          {
            "id": "bXracUbj3EQ",
            "title": "NIMCET 2026 Restricted Permutation | Permutation And Combination | Mathematics | PW NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/bXracUbj3EQ/hqdefault.jpg",
            "duration": "47:39"
          },
          {
            "id": "GFBRN8vr76Y",
            "title": "NIMCET 2026 Circular Permutation | Permutation And Combination | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/GFBRN8vr76Y/hqdefault.jpg",
            "duration": "39:45"
          },
          {
            "id": "gITk81MEDw0",
            "title": "NIMCET 2026 Properties of nCr | Permutation And Combination | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/gITk81MEDw0/hqdefault.jpg",
            "duration": "39:31"
          },
          {
            "id": "i-hBz2jQKg8",
            "title": "NIMCET 2026 Formation of Groups | Permutation And Combination | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/i-hBz2jQKg8/hqdefault.jpg",
            "duration": "46:00"
          },
          {
            "id": "AOa_C_AXNkQ",
            "title": "NIMCET 2026 Pascal Triangles | Binomial theorem | Mathematics | PW NIMCET #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/AOa_C_AXNkQ/hqdefault.jpg",
            "duration": "40:56"
          },
          {
            "id": "q10Js1Zj7Ik",
            "title": "Indefinite Integration 02: Integration by Basic Manipulation and Substitution | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/q10Js1Zj7Ik/hqdefault.jpg",
            "duration": "57:30"
          },
          {
            "id": "bot3Ut-1aeA",
            "title": "NIMCET 2026 | Indefinite Integration 03: Integration by Substitution | PW NIMCET #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/bot3Ut-1aeA/hqdefault.jpg",
            "duration": "47:54"
          },
          {
            "id": "BVGO0yjMA2E",
            "title": "Indefinite Integration 04: Integration by Parts & 2 Special Forms | NIMCET 2026 #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/BVGO0yjMA2E/hqdefault.jpg",
            "duration": "44:58"
          },
          {
            "id": "oGgVw0iWrpA",
            "title": "NIMCET MCQ Series Arithmetic, Geometric, Harmonic Progressions #1| NIMCET 2026 #nimcet #nimcet2026",
            "thumbnail": "https://i.ytimg.com/vi/oGgVw0iWrpA/hqdefault.jpg",
            "duration": "1:26:39"
          },
          {
            "id": "eY8IlUAyles",
            "title": "NIMCET 2026 | Arithmetic & Geometric Progressions (AP & GP) Part 1 | MCQ Series by Keshav Sir 🚀",
            "thumbnail": "https://i.ytimg.com/vi/eY8IlUAyles/hqdefault.jpg",
            "duration": "1:08:38"
          },
          {
            "id": "e_CcizXfhMA",
            "title": "NIMCET 2026 | Arithmetic & Geometric Progressions (AP & GP) Part 2 | MCQ Series by Keshav Sir 🚀",
            "thumbnail": "https://i.ytimg.com/vi/e_CcizXfhMA/hqdefault.jpg",
            "duration": "1:10:37"
          },
          {
            "id": "812KGM3a9qI",
            "title": "NIMCET 2026 | NIMCET MCQ Series: AP_GP_HP NIMCET PYQ Complete Discussion #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/812KGM3a9qI/hqdefault.jpg",
            "duration": "1:04:43"
          },
          {
            "id": "yXjJ2vHX_7o",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Permutation and Combinations Part-1 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/yXjJ2vHX_7o/hqdefault.jpg",
            "duration": "1:07:26"
          },
          {
            "id": "Fl80CgBn32g",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 01 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/Fl80CgBn32g/hqdefault.jpg",
            "duration": "1:05:57"
          },
          {
            "id": "58qLhKYwHxU",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 02 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/58qLhKYwHxU/hqdefault.jpg",
            "duration": "1:05:58"
          },
          {
            "id": "e_-KXIcP5LE",
            "title": "NIMCET 2026 | NIMCET MCQ Series: Binomial Theorem By Keshav Sir Part 03 #nimcet2026 #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/e_-KXIcP5LE/hqdefault.jpg",
            "duration": "39:33"
          },
          {
            "id": "sVBn1lRtZPw",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 1 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/sVBn1lRtZPw/hqdefault.jpg",
            "duration": "1:26:58"
          },
          {
            "id": "T62bqnD8BK8",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 2 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/T62bqnD8BK8/hqdefault.jpg",
            "duration": "1:07:15"
          },
          {
            "id": "boACYK1xBrM",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY PART 3 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/boACYK1xBrM/hqdefault.jpg",
            "duration": "57:11"
          },
          {
            "id": "0IbLms13XJE",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 1 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/0IbLms13XJE/hqdefault.jpg",
            "duration": "49:26"
          },
          {
            "id": "kEP0l_YmoyE",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 2 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/kEP0l_YmoyE/hqdefault.jpg",
            "duration": "55:35"
          },
          {
            "id": "nmiO7SjJ-6Y",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | PROBABILITY NIMCET PYQ Complete Discussion PART 3 BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/nmiO7SjJ-6Y/hqdefault.jpg",
            "duration": "49:32"
          },
          {
            "id": "yzCubhhjzkk",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Static Concepts And PYQ | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/yzCubhhjzkk/hqdefault.jpg",
            "duration": "1:11:10"
          },
          {
            "id": "SJ-KIkYhmSk",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Static Concepts And PYQ Part 3 | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/SJ-KIkYhmSk/hqdefault.jpg",
            "duration": "1:07:50"
          },
          {
            "id": "tzCFPTssSZc",
            "title": "NIMCET 2026 | NIMCET MCQs SERIES | Set, relation Function Part 01 | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/tzCFPTssSZc/hqdefault.jpg",
            "duration": "1:06:40"
          },
          {
            "id": "cVuehI7LxaI",
            "title": "Set, Relation Function Part 2 | NIMCET 2026 | NIMCET MCQs SERIES | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/cVuehI7LxaI/hqdefault.jpg",
            "duration": "50:40"
          },
          {
            "id": "oMfRmymBwXo",
            "title": "NIMCET 2026 Information Brochure Released 🚨 Important Update for Aspirants",
            "thumbnail": "https://i.ytimg.com/vi/oMfRmymBwXo/hqdefault.jpg",
            "duration": "34:33"
          },
          {
            "id": "TvuSia9XTek",
            "title": "Quadratic Equation Part 01 | NIMCET 2026 | NIMCET MCQs SERIES | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/TvuSia9XTek/hqdefault.jpg",
            "duration": "1:13:12"
          },
          {
            "id": "CGyUeZcH3SI",
            "title": "Introduction To Coordinate Geometry | NIMCET 2026 | Free Crash Course | | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/CGyUeZcH3SI/hqdefault.jpg",
            "duration": "1:01:37"
          },
          {
            "id": "BIrIZeuJw50",
            "title": "Various Forms of the Equation of a straight Line | NIMCET 2026 | Free Crash Course | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/BIrIZeuJw50/hqdefault.jpg",
            "duration": "1:25:18"
          },
          {
            "id": "JR0iW9Vgt9g",
            "title": "Foot of Perpendicular & Image of a Point | NIMCET 2026 | Free Crash Course | BY KESHAV SIR",
            "thumbnail": "https://i.ytimg.com/vi/JR0iW9Vgt9g/hqdefault.jpg",
            "duration": "1:22:00"
          },
          {
            "id": "o7AcmVrlUbQ",
            "title": "Definite Integration | Part 1 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/o7AcmVrlUbQ/hqdefault.jpg",
            "duration": "43:56"
          },
          {
            "id": "M8eg6GaqXw4",
            "title": "Part Of Straight Line | Part 2 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/M8eg6GaqXw4/hqdefault.jpg",
            "duration": "1:01:17"
          },
          {
            "id": "Ik0mMXWUuZc",
            "title": "Part Of Straight PYQ | Part 2 | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/Ik0mMXWUuZc/hqdefault.jpg",
            "duration": "1:00:34"
          },
          {
            "id": "xMEX2l4ec4E",
            "title": "Different Forms Of The Equations of A Circle | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/xMEX2l4ec4E/hqdefault.jpg",
            "duration": "56:42"
          },
          {
            "id": "OO1GuYlu-Ws",
            "title": "Tangent of a Circle, Normal To A Circle At A Given Point | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/OO1GuYlu-Ws/hqdefault.jpg",
            "duration": "54:09"
          },
          {
            "id": "5Arr0uW_Q1c",
            "title": "Director circle and Equation, Intersection of two circles, Radical axis | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/5Arr0uW_Q1c/hqdefault.jpg",
            "duration": "57:42"
          },
          {
            "id": "CWtRO-XprYc",
            "title": "Tangents & Normal to General Circle, Chords of A Circle | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/CWtRO-XprYc/hqdefault.jpg",
            "duration": "50:47"
          },
          {
            "id": "VSKknJ3cmR8",
            "title": "Number,Length & Equations of Common Tangents | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/VSKknJ3cmR8/hqdefault.jpg",
            "duration": "44:20"
          },
          {
            "id": "yE_eBG6kWe8",
            "title": "Family of Circles-Case-4 to 5, Angle, 2 Circles, Orthogonal Circles | Mathematics | NIMCET 2026",
            "thumbnail": "https://i.ytimg.com/vi/yE_eBG6kWe8/hqdefault.jpg",
            "duration": "39:34"
          }
        ]
      },
      {
        "id": "PLW0IwdnohveU",
        "title": "NIMCET 2027 English Complete Preparation | Kriti Ma'am",
        "thumbnail": "https://i.ytimg.com/vi/rJh3fNXdKLM/hqdefault.jpg",
        "videoCount": 28,
        "videos": [
          {
            "id": "rJh3fNXdKLM",
            "title": "NIMCET 2027 English | Articles in One Shot 🔥 | Project NIT | English Class 1",
            "thumbnail": "https://i.ytimg.com/vi/rJh3fNXdKLM/hqdefault.jpg",
            "duration": "43:33"
          },
          {
            "id": "_fjzrU-LODk",
            "title": "NIMCET 2027 English Grammar | 10 Most Important Grammar Rules | Class 26 | Complete Preparation",
            "thumbnail": "https://i.ytimg.com/vi/_fjzrU-LODk/hqdefault.jpg",
            "duration": "45:55"
          },
          {
            "id": "vaRCsJl9Nf4",
            "title": "NIMCET 2027 English Grammar | Basics of Grammar | Complete Class 25",
            "thumbnail": "https://i.ytimg.com/vi/vaRCsJl9Nf4/hqdefault.jpg",
            "duration": "52:20"
          },
          {
            "id": "5cer9BHE3tg",
            "title": "NIMCET 2027 English Class 24 | Idioms and Phrases Part 2 | Important Questions & Tricks",
            "thumbnail": "https://i.ytimg.com/vi/5cer9BHE3tg/hqdefault.jpg",
            "duration": "40:56"
          },
          {
            "id": "UlPryLQHvtA",
            "title": "NIMCET 2027 English Class 23 | Idioms and Phrases Part 1 | Important Questions & Tricks",
            "thumbnail": "https://i.ytimg.com/vi/UlPryLQHvtA/hqdefault.jpg",
            "duration": "39:26"
          },
          {
            "id": "hcBNNXBxoFM",
            "title": "NIMCET 2027 | Reading Comprehension & Passage Practice | English Grammar Class 2",
            "thumbnail": "https://i.ytimg.com/vi/hcBNNXBxoFM/hqdefault.jpg",
            "duration": "43:01"
          },
          {
            "id": "Y7RkM4e6GOc",
            "title": "NIMCET 2027 English Grammar | Parts of Speech – Complete One-Shot 🔥 | Class 21",
            "thumbnail": "https://i.ytimg.com/vi/Y7RkM4e6GOc/hqdefault.jpg",
            "duration": "53:15"
          },
          {
            "id": "C1eiajJJmKk",
            "title": "NIMCET 2027 English Grammar | Most Important Grammar Questions You Shouldn't Miss 🔥 | Class 20",
            "thumbnail": "https://i.ytimg.com/vi/C1eiajJJmKk/hqdefault.jpg",
            "duration": "48:45"
          },
          {
            "id": "tN_nHlDKisM",
            "title": "NIMCET 2027 English Grammar | Subject Verb Agreement | Class 19 | NIMCET English Preparation",
            "thumbnail": "https://i.ytimg.com/vi/tN_nHlDKisM/hqdefault.jpg",
            "duration": "45:52"
          },
          {
            "id": "3e-x8BXNzg0",
            "title": "NIMCET 2027 | English Grammar PYQs 2026 | Previous Year Questions | Class 18",
            "thumbnail": "https://i.ytimg.com/vi/3e-x8BXNzg0/hqdefault.jpg",
            "duration": "45:38"
          },
          {
            "id": "ij3fyge1-08",
            "title": "NIMCET 2027 English Grammar | Adverb Practice Session | Class 17 | NIMCET English",
            "thumbnail": "https://i.ytimg.com/vi/ij3fyge1-08/hqdefault.jpg",
            "duration": "46:37"
          },
          {
            "id": "4vnjaZV19iQ",
            "title": "NIMCET 2027 Vocabulary Series | English Grammar | Adverb | Complete Concept Class 16",
            "thumbnail": "https://i.ytimg.com/vi/4vnjaZV19iQ/hqdefault.jpg",
            "duration": "44:21"
          },
          {
            "id": "Jf906knGdDA",
            "title": "NIMCET 2027 Vocabulary Series | Practice Session VERB Class 15",
            "thumbnail": "https://i.ytimg.com/vi/Jf906knGdDA/hqdefault.jpg",
            "duration": "46:15"
          },
          {
            "id": "-e6gNkEKi-o",
            "title": "NIMCET 2027 Vocabulary Series | VERB Class 14",
            "thumbnail": "https://i.ytimg.com/vi/-e6gNkEKi-o/hqdefault.jpg",
            "duration": "51:26"
          },
          {
            "id": "n-Flo_OmMDQ",
            "title": "NIMCET 2027 Vocabulary Series | Practice Session Adjective Class 13",
            "thumbnail": "https://i.ytimg.com/vi/n-Flo_OmMDQ/hqdefault.jpg",
            "duration": "46:01"
          },
          {
            "id": "KKULkh2g9cc",
            "title": "NIMCET 2027 Vocabulary Series | Adjective Class 12",
            "thumbnail": "https://i.ytimg.com/vi/KKULkh2g9cc/hqdefault.jpg",
            "duration": "35:51"
          },
          {
            "id": "-BRl8i6MvR8",
            "title": "NIMCET 2027 Vocabulary Series | Vocabulary Series Part 3 Class 11",
            "thumbnail": "https://i.ytimg.com/vi/-BRl8i6MvR8/hqdefault.jpg",
            "duration": "49:01"
          },
          {
            "id": "HjzlF9EpQaw",
            "title": "NIMCET 2027 Adjective Practice Session | Vocabulary Series Part 3 Class 10",
            "thumbnail": "https://i.ytimg.com/vi/HjzlF9EpQaw/hqdefault.jpg",
            "duration": "47:41"
          },
          {
            "id": "_I5L-VVruhc",
            "title": "NIMCET 2027 Adjective Practice Session | Vocabulary Series | Class 9",
            "thumbnail": "https://i.ytimg.com/vi/_I5L-VVruhc/hqdefault.jpg",
            "duration": "54:11"
          },
          {
            "id": "bWAeTf76Q3s",
            "title": "NIMCET 2027 Adjective | Vocabulary Series Part-1 | Class 8",
            "thumbnail": "https://i.ytimg.com/vi/bWAeTf76Q3s/hqdefault.jpg",
            "duration": "47:16"
          },
          {
            "id": "vYJzsF2DJTk",
            "title": "NIMCET 2027 English Grammar | Vocabulary Series Part-2 | Class 7",
            "thumbnail": "https://i.ytimg.com/vi/vYJzsF2DJTk/hqdefault.jpg",
            "duration": "39:56"
          },
          {
            "id": "y6hSztpfWC8",
            "title": "NIMCET vs CUET PG vs MAH MCA CET vs TANCET | Which MCA Entrance Exam Is Best?",
            "thumbnail": "https://i.ytimg.com/vi/y6hSztpfWC8/hqdefault.jpg",
            "duration": "29:33"
          },
          {
            "id": "cGpNw5X84v0",
            "title": "NIMCET 2027 English Grammar | Vocabulary Series Part-1 | Class 6",
            "thumbnail": "https://i.ytimg.com/vi/cGpNw5X84v0/hqdefault.jpg",
            "duration": "40:51"
          },
          {
            "id": "0A1wRBp6ofQ",
            "title": "NIMCET 2027 | Pronoun in English Grammar | Practice Session | Class 5",
            "thumbnail": "https://i.ytimg.com/vi/0A1wRBp6ofQ/hqdefault.jpg",
            "duration": "33:36"
          },
          {
            "id": "UC2LgvZCJu4",
            "title": "NIMCET 2027 | Pronoun in English Grammar | Practice Session | Class 4",
            "thumbnail": "https://i.ytimg.com/vi/UC2LgvZCJu4/hqdefault.jpg",
            "duration": "50:05"
          },
          {
            "id": "0VJL7Bk8r1c",
            "title": "NIMCET 2027 | Noun in English Grammar | Practice Session | Class 3",
            "thumbnail": "https://i.ytimg.com/vi/0VJL7Bk8r1c/hqdefault.jpg",
            "duration": "48:26"
          },
          {
            "id": "Bhk3RNOOvQQ",
            "title": "NIMCET 2027 | Noun in English Grammar | Class 2",
            "thumbnail": "https://i.ytimg.com/vi/Bhk3RNOOvQQ/hqdefault.jpg",
            "duration": "47:26"
          },
          {
            "id": "BKvVuuhx8hU",
            "title": "NIMCET 2027 | Articles in English Grammar | Class 1",
            "thumbnail": "https://i.ytimg.com/vi/BKvVuuhx8hU/hqdefault.jpg",
            "duration": "35:30"
          }
        ]
      },
      {
        "id": "PLZgxAAnv08H0",
        "title": "NIMCET 2027 Complete Computer Preparation | Shashank Sir",
        "thumbnail": "https://i.ytimg.com/vi/f5WAEnLs2fw/hqdefault.jpg",
        "videoCount": 90,
        "videos": [
          {
            "id": "f5WAEnLs2fw",
            "title": "NIMCET 2027 Preparation | Python Practice Questions | Programming Fundamentals | Project NIT Class 8",
            "thumbnail": "https://i.ytimg.com/vi/f5WAEnLs2fw/hqdefault.jpg",
            "duration": "Upcoming"
          },
          {
            "id": "B0t26bF9yJs",
            "title": "NIMCET 2027 Preparation | Introduction to Python | Programming Fundamentals | Project NIT Class 6",
            "thumbnail": "https://i.ytimg.com/vi/B0t26bF9yJs/hqdefault.jpg",
            "duration": "58:08"
          },
          {
            "id": "SExUNKo1kDM",
            "title": "NIMCET 2027 Computer Science 🔥 | Tokens & Data Types in Python | Project NIT Class 7",
            "thumbnail": "https://i.ytimg.com/vi/SExUNKo1kDM/hqdefault.jpg",
            "duration": "1:05:45"
          },
          {
            "id": "ndeoIhTgo08",
            "title": "NIMCET 2027 Computer Science | MySQL Mock Test & PYQs | Database Fundamentals Project NIT | Class 5",
            "thumbnail": "https://i.ytimg.com/vi/ndeoIhTgo08/hqdefault.jpg",
            "duration": "56:02"
          },
          {
            "id": "_ihCSpEsX-Y",
            "title": "NIMCET 2027 | Database Fundamentals Doubt Session & PYQs | Project NIT | Class 4",
            "thumbnail": "https://i.ytimg.com/vi/_ihCSpEsX-Y/hqdefault.jpg",
            "duration": "1:04:56"
          },
          {
            "id": "5eKESJ-YbHw",
            "title": "NIMCET 2027 Computer Science | DDL Commands in DBMS 🔥 | Project NIT | Class 3",
            "thumbnail": "https://i.ytimg.com/vi/5eKESJ-YbHw/hqdefault.jpg",
            "duration": "1:01:17"
          },
          {
            "id": "Uu4GBMGaxCs",
            "title": "NIMCET 2027 Computer Science | DDL Commands in DBMS 🔥 | Project NIT | Class 2",
            "thumbnail": "https://i.ytimg.com/vi/Uu4GBMGaxCs/hqdefault.jpg",
            "duration": "1:03:00"
          },
          {
            "id": "tej3_G5d_t0",
            "title": "NIMCET 2027 Computer Science | DDL Commands in DBMS 🔥 | Project NIT | Class 1",
            "thumbnail": "https://i.ytimg.com/vi/tej3_G5d_t0/hqdefault.jpg",
            "duration": "1:04:44"
          },
          {
            "id": "MYcV8ucB-fw",
            "title": "NIMCET 2027 Computer Awareness Mock Test 1 🔥 | Topic Wise Mock Test | Class 81",
            "thumbnail": "https://i.ytimg.com/vi/MYcV8ucB-fw/hqdefault.jpg",
            "duration": "46:55"
          },
          {
            "id": "UkWftYaRAxc",
            "title": "NIMCET 2027 DBMS Preparation | SQL Commands Explained | Database Fundamentals Class 80",
            "thumbnail": "https://i.ytimg.com/vi/UkWftYaRAxc/hqdefault.jpg",
            "duration": "59:25"
          },
          {
            "id": "EWjfd445gIk",
            "title": "NIMCET 2027 SQL Basics | Database Fundamentals | SQL Concepts & Queries | Class 79 🔥",
            "thumbnail": "https://i.ytimg.com/vi/EWjfd445gIk/hqdefault.jpg",
            "duration": "1:02:18"
          },
          {
            "id": "oExCXssTX6Q",
            "title": "NIMCET 2027 DBMS | Database Fundamentals | Complete Class 78",
            "thumbnail": "https://i.ytimg.com/vi/oExCXssTX6Q/hqdefault.jpg",
            "duration": "56:37"
          },
          {
            "id": "1a-9ligrDbU",
            "title": "NIMCET 2027 Internet & Emails | Doubt Session & Quiz-15 | Class 77",
            "thumbnail": "https://i.ytimg.com/vi/1a-9ligrDbU/hqdefault.jpg",
            "duration": "1:04:53"
          },
          {
            "id": "jnjM3j3P7f8",
            "title": "NIMCET 2027 + CUET PG 2027 | Complete Preparation & Revision Strategy",
            "thumbnail": "https://i.ytimg.com/vi/jnjM3j3P7f8/hqdefault.jpg",
            "duration": "31:55"
          },
          {
            "id": "j93wt7xTdbg",
            "title": "NIMCET 2027 Computer Awareness | Leaderboard Quiz 14 | Class 76 | Internet & Emails",
            "thumbnail": "https://i.ytimg.com/vi/j93wt7xTdbg/hqdefault.jpg",
            "duration": "57:01"
          },
          {
            "id": "bk9arNZSRAU",
            "title": "NIMCET 2027 Computer Awareness | Doubt Session & PYQs | Class 75 | Internet & Emails",
            "thumbnail": "https://i.ytimg.com/vi/bk9arNZSRAU/hqdefault.jpg",
            "duration": "45:28"
          },
          {
            "id": "VwbmaLXigUE",
            "title": "NIMCET 2027 Computer Awareness | Computer Viruses | Class 74 | Internet & Emails",
            "thumbnail": "https://i.ytimg.com/vi/VwbmaLXigUE/hqdefault.jpg",
            "duration": "1:06:40"
          },
          {
            "id": "Xyjf8QC3T5A",
            "title": "NIMCET 2027 Computer Security & Privacy | Internet & Emails | Class 73 | Complete Preparation",
            "thumbnail": "https://i.ytimg.com/vi/Xyjf8QC3T5A/hqdefault.jpg",
            "duration": "1:07:09"
          },
          {
            "id": "R7cH60R3Jds",
            "title": "NIMCET 2027 Computer Security & Privacy | Internet & Emails | Class 72 | Complete Preparation",
            "thumbnail": "https://i.ytimg.com/vi/R7cH60R3Jds/hqdefault.jpg",
            "duration": "1:02:17"
          },
          {
            "id": "Ud6lEU_QMPY",
            "title": "NIMCET 2027 | Computer Networks | Internet & Emails | Class 71 | Part 2",
            "thumbnail": "https://i.ytimg.com/vi/Ud6lEU_QMPY/hqdefault.jpg",
            "duration": "1:05:08"
          },
          {
            "id": "iuR7torV0iM",
            "title": "NIMCET 2027 | Computer Networks | Internet & Emails | Class 69 | Part 1",
            "thumbnail": "https://i.ytimg.com/vi/iuR7torV0iM/hqdefault.jpg",
            "duration": "1:04:12"
          },
          {
            "id": "NRWpj1OKi4M",
            "title": "NIMCET 2027 | Combinational & Sequential Circuit Practice Questions | Data Representation Class 68",
            "thumbnail": "https://i.ytimg.com/vi/NRWpj1OKi4M/hqdefault.jpg",
            "duration": "1:06:08"
          },
          {
            "id": "jJtTRkGhfQs",
            "title": "NIMCET 2027 | Data Representation Leaderboard Quiz 12 | Class 67 | Practice MCQs",
            "thumbnail": "https://i.ytimg.com/vi/jJtTRkGhfQs/hqdefault.jpg",
            "duration": "1:04:13"
          },
          {
            "id": "g8JSLgasyg4",
            "title": "NIMCET 2027 | Registers in Sequential Circuits | Data Representation Class 66",
            "thumbnail": "https://i.ytimg.com/vi/g8JSLgasyg4/hqdefault.jpg",
            "duration": "1:01:29"
          },
          {
            "id": "moIeC_fupvk",
            "title": "NIMCET 2027 Data Representation | D & T Flip Flops Explained 🔥 | Class 65",
            "thumbnail": "https://i.ytimg.com/vi/moIeC_fupvk/hqdefault.jpg",
            "duration": "1:03:35"
          },
          {
            "id": "wMdYQwn6hL4",
            "title": "NIMCET 2027 Data Representation | SR & JK Flip Flops Explained 🔥 | Class 64",
            "thumbnail": "https://i.ytimg.com/vi/wMdYQwn6hL4/hqdefault.jpg",
            "duration": "1:04:53"
          },
          {
            "id": "zwpjRDIco_s",
            "title": "NIMCET 2027 Data Representation | Important Practice Questions 🔥 | Class 63",
            "thumbnail": "https://i.ytimg.com/vi/zwpjRDIco_s/hqdefault.jpg",
            "duration": "1:03:01"
          },
          {
            "id": "5D0lHPQHH_A",
            "title": "NIMCET 2027 Data Representation | Leaderboard Quiz 11 | Class 62 | Practice Test",
            "thumbnail": "https://i.ytimg.com/vi/5D0lHPQHH_A/hqdefault.jpg",
            "duration": "1:00:44"
          },
          {
            "id": "txc-EQPxIgo",
            "title": "NIMCET 2027 | Flip Flops Explained | Data Representation | Digital Logic | Class 61 Part 2",
            "thumbnail": "https://i.ytimg.com/vi/txc-EQPxIgo/hqdefault.jpg",
            "duration": "58:49"
          },
          {
            "id": "rxWeAX3XyqE",
            "title": "NIMCET 2027 | Flip Flops Explained | Data Representation | Digital Logic | Part 1",
            "thumbnail": "https://i.ytimg.com/vi/rxWeAX3XyqE/hqdefault.jpg",
            "duration": "1:04:18"
          },
          {
            "id": "-CcyXdwldbM",
            "title": "NIMCET 2027 | Latches Explained | Data Representation | Digital Logic | Class 59",
            "thumbnail": "https://i.ytimg.com/vi/-CcyXdwldbM/hqdefault.jpg",
            "duration": "1:05:18"
          },
          {
            "id": "d7qVHu8Wl50",
            "title": "NIMCET 2027 | Multiplexers & Demultiplexers Explained | Data Representation | Computer Science",
            "thumbnail": "https://i.ytimg.com/vi/d7qVHu8Wl50/hqdefault.jpg",
            "duration": "1:01:07"
          },
          {
            "id": "QAOnnPtAT0s",
            "title": "NIMCET 2027 Data Representation Class 57 | Practice Set of Questions | NIMCET CS Preparation",
            "thumbnail": "https://i.ytimg.com/vi/QAOnnPtAT0s/hqdefault.jpg",
            "duration": "1:14:25"
          },
          {
            "id": "E39r4_D9iss",
            "title": "NIMCET 2027 Data Representation Class 56 | Sequential Circuits | NIMCET Computer Science",
            "thumbnail": "https://i.ytimg.com/vi/E39r4_D9iss/hqdefault.jpg",
            "duration": "56:18"
          },
          {
            "id": "TywVT6YtIa8",
            "title": "NIMCET 2027 Data Representation Class 55 | Combinational Circuits | NIMCET Computer Science",
            "thumbnail": "https://i.ytimg.com/vi/TywVT6YtIa8/hqdefault.jpg",
            "duration": "1:02:32"
          },
          {
            "id": "cr4T0faV1zU",
            "title": "NIMCET 2027 Data Representation Class 54 | Realization of Logic Gates Using NAND & NOR",
            "thumbnail": "https://i.ytimg.com/vi/cr4T0faV1zU/hqdefault.jpg",
            "duration": "58:37"
          },
          {
            "id": "XiJDVeRguWs",
            "title": "NIMCET 2027 Data Representation Class 53 | Leaderboard Quiz 9 | Data Representation Quiz",
            "thumbnail": "https://i.ytimg.com/vi/XiJDVeRguWs/hqdefault.jpg",
            "duration": "1:04:20"
          },
          {
            "id": "rWacXQj1wzM",
            "title": "NIMCET 2027 Data Representation Class 52 | Addition & Subtraction Using 2’s Complement",
            "thumbnail": "https://i.ytimg.com/vi/rWacXQj1wzM/hqdefault.jpg",
            "duration": "1:04:08"
          },
          {
            "id": "OrO58qyMuyo",
            "title": "NIMCET 2027 | Boolean Expression & Logic Gates Simplification | Data Representation | Class 51",
            "thumbnail": "https://i.ytimg.com/vi/OrO58qyMuyo/hqdefault.jpg",
            "duration": "1:04:34"
          },
          {
            "id": "0k1VD2zfPWw",
            "title": "NIMCET 2027 | POS Simplification Using K-Maps | Boolean Algebra | Data Representation | Class 50",
            "thumbnail": "https://i.ytimg.com/vi/0k1VD2zfPWw/hqdefault.jpg",
            "duration": "1:20:40"
          },
          {
            "id": "zwv9N9bjOVA",
            "title": "NIMCET 2027 Data Representation | SOP Simplification Using K-Maps | Class 49",
            "thumbnail": "https://i.ytimg.com/vi/zwv9N9bjOVA/hqdefault.jpg",
            "duration": "1:05:52"
          },
          {
            "id": "j1UHghTYSsg",
            "title": "NIMCET 2027 Data Representation | Karnaugh Maps (K-Maps) | Class 48 Part 2",
            "thumbnail": "https://i.ytimg.com/vi/j1UHghTYSsg/hqdefault.jpg",
            "duration": "1:19:32"
          },
          {
            "id": "Mqo62m2Zc2Q",
            "title": "NIMCET 2027 Data Representation | Karnaugh Maps (K-Maps) | Class 47 Part 1",
            "thumbnail": "https://i.ytimg.com/vi/Mqo62m2Zc2Q/hqdefault.jpg",
            "duration": "1:08:44"
          },
          {
            "id": "BPLntETlMEE",
            "title": "NIMCET 2027 Data Representation | Boolean Algebra Formulas & Postulates | Class 46",
            "thumbnail": "https://i.ytimg.com/vi/BPLntETlMEE/hqdefault.jpg",
            "duration": "1:02:35"
          },
          {
            "id": "2JTW_OT6kVQ",
            "title": "NIMCET 2027 Data Representation | Boolean Algebra & Advanced Logic Gates | Class 45",
            "thumbnail": "https://i.ytimg.com/vi/2JTW_OT6kVQ/hqdefault.jpg",
            "duration": "1:04:46"
          },
          {
            "id": "NWJDSBOAipk",
            "title": "NIMCET 2027 Data Representation | Boolean Algebra & Logic Gates | Class 44 | Part 1",
            "thumbnail": "https://i.ytimg.com/vi/NWJDSBOAipk/hqdefault.jpg",
            "duration": "1:17:58"
          },
          {
            "id": "yq9CxCQeE9I",
            "title": "NIMCET 2027 Data Representation | PYQs on Floating Point Numbers | NIMCET PYQ Practice | Class 43",
            "thumbnail": "https://i.ytimg.com/vi/yq9CxCQeE9I/hqdefault.jpg",
            "duration": "1:04:24"
          },
          {
            "id": "POlNdVxHUJc",
            "title": "NIMCET 2027 Data Representation | Floating Point Numbers | Class 42 | NIMCET Preparation",
            "thumbnail": "https://i.ytimg.com/vi/POlNdVxHUJc/hqdefault.jpg",
            "duration": "1:13:09"
          },
          {
            "id": "mBS8wC2cuPY",
            "title": "NIMCET 2027 Data Representation | Doubt Session & Practice Questions | Class 41",
            "thumbnail": "https://i.ytimg.com/vi/mBS8wC2cuPY/hqdefault.jpg",
            "duration": "1:09:57"
          },
          {
            "id": "cJYdwKOqPwY",
            "title": "NIMCET 2027 Data Representation | Leaderboard Quizz | Class 40",
            "thumbnail": "https://i.ytimg.com/vi/cJYdwKOqPwY/hqdefault.jpg",
            "duration": "58:05"
          },
          {
            "id": "jSXB1RcpF8g",
            "title": "NIMCET 2027 Data Representation | Floating and Fixed Point Representation or class 39",
            "thumbnail": "https://i.ytimg.com/vi/jSXB1RcpF8g/hqdefault.jpg",
            "duration": "1:03:26"
          },
          {
            "id": "c2ODF3iy-bs",
            "title": "NIMCET 2027 Data Representation | Binary Arithmetic Class 38",
            "thumbnail": "https://i.ytimg.com/vi/c2ODF3iy-bs/hqdefault.jpg",
            "duration": "1:05:25"
          },
          {
            "id": "gm8veGA9otA",
            "title": "NIMCET 2027 Data Representation | Complements Class 37",
            "thumbnail": "https://i.ytimg.com/vi/gm8veGA9otA/hqdefault.jpg",
            "duration": "1:02:00"
          },
          {
            "id": "-MyvkUbe768",
            "title": "NIMCET 2027 Data Representation | Doubt Session & Practice Questions Class 36",
            "thumbnail": "https://i.ytimg.com/vi/-MyvkUbe768/hqdefault.jpg",
            "duration": "1:05:51"
          },
          {
            "id": "ORCNgPITLJY",
            "title": "NIMCET 2027 Data Representation | Leaderboard Quizz | Class 35",
            "thumbnail": "https://i.ytimg.com/vi/ORCNgPITLJY/hqdefault.jpg",
            "duration": "1:04:36"
          },
          {
            "id": "FK-fFIVgh24",
            "title": "NIMCET 2027 Data Representation | IBinary & Decimal Numbers | Class 34",
            "thumbnail": "https://i.ytimg.com/vi/FK-fFIVgh24/hqdefault.jpg",
            "duration": "58:15"
          },
          {
            "id": "s7GL1q8V0jY",
            "title": "NIMCET 2027 Data Representation | Introduction to Number Systems | Class 33",
            "thumbnail": "https://i.ytimg.com/vi/s7GL1q8V0jY/hqdefault.jpg",
            "duration": "1:05:02"
          },
          {
            "id": "zdRRyPoid3c",
            "title": "NIMCET 2027 Leaderboard Quiz | Computer Software | Class 32",
            "thumbnail": "https://i.ytimg.com/vi/zdRRyPoid3c/hqdefault.jpg",
            "duration": "59:11"
          },
          {
            "id": "guXuqnLOjio",
            "title": "NIMCET 2027 Leaderboard Quiz | Computer Software | Class 31",
            "thumbnail": "https://i.ytimg.com/vi/guXuqnLOjio/hqdefault.jpg",
            "duration": "1:04:30"
          },
          {
            "id": "99Q7OCkRDhg",
            "title": "NIMCET 2027 Microsoft Powerpoint | Computer Software | Class 30",
            "thumbnail": "https://i.ytimg.com/vi/99Q7OCkRDhg/hqdefault.jpg",
            "duration": "1:01:46"
          },
          {
            "id": "O2DPSrj-QB0",
            "title": "NIMCET 2026 Rank 249 🔥 Drop Year से NIT Allahabad तक | Anuj की पूरी Success Story",
            "thumbnail": "https://i.ytimg.com/vi/O2DPSrj-QB0/hqdefault.jpg",
            "duration": "10:23"
          },
          {
            "id": "3XX9DlMXraY",
            "title": "NIMCET 2027 Microsoft Excel | Computer Software | Class 29",
            "thumbnail": "https://i.ytimg.com/vi/3XX9DlMXraY/hqdefault.jpg",
            "duration": "1:02:46"
          },
          {
            "id": "1_Tx-ylBeUs",
            "title": "NIMCET 2027 Microsoft Word | Computer Software | Class 28",
            "thumbnail": "https://i.ytimg.com/vi/1_Tx-ylBeUs/hqdefault.jpg",
            "duration": "1:01:21"
          },
          {
            "id": "knO8RI9nRn4",
            "title": "NIMCET 2027 Leaderboard Quiz -4 | Computer Software | Class 27",
            "thumbnail": "https://i.ytimg.com/vi/knO8RI9nRn4/hqdefault.jpg",
            "duration": "58:11"
          },
          {
            "id": "RaSPmEdWjwo",
            "title": "NIMCET 2027 Microsoft Windows & its Shortcuts | Computer Software | Class 26",
            "thumbnail": "https://i.ytimg.com/vi/RaSPmEdWjwo/hqdefault.jpg",
            "duration": "1:00:36"
          },
          {
            "id": "I072SpM6pQA",
            "title": "NIMCET 2027 Microsoft Window | Computer Software | Class 25",
            "thumbnail": "https://i.ytimg.com/vi/I072SpM6pQA/hqdefault.jpg",
            "duration": "59:36"
          },
          {
            "id": "XudWkK2FprI",
            "title": "NIMCET 2027 Leader Board Quiz| Computer Software | Class 24",
            "thumbnail": "https://i.ytimg.com/vi/XudWkK2FprI/hqdefault.jpg",
            "duration": "1:01:46"
          },
          {
            "id": "11-f6So7Wo4",
            "title": "NIMCET 2027 Practice Session| Computer Software | Class 23",
            "thumbnail": "https://i.ytimg.com/vi/11-f6So7Wo4/hqdefault.jpg",
            "duration": "1:04:26"
          },
          {
            "id": "k8i82N1cOf4",
            "title": "NIMCET 2027 File Management | Computer Software | Class 22",
            "thumbnail": "https://i.ytimg.com/vi/k8i82N1cOf4/hqdefault.jpg",
            "duration": "1:05:30"
          },
          {
            "id": "75RDRhl7gCM",
            "title": "NIMCET 2027 Measuring Units of Memory | Computer Software | Class 21",
            "thumbnail": "https://i.ytimg.com/vi/75RDRhl7gCM/hqdefault.jpg",
            "duration": "1:07:20"
          },
          {
            "id": "IHICOvoYSUM",
            "title": "NIMCET 2027 Memory Management | Computer Software | Class 20",
            "thumbnail": "https://i.ytimg.com/vi/IHICOvoYSUM/hqdefault.jpg",
            "duration": "1:05:51"
          },
          {
            "id": "ycf4bODqs3Y",
            "title": "NIMCET 2027 Process Management Formulas | Computer Software | Class 19",
            "thumbnail": "https://i.ytimg.com/vi/ycf4bODqs3Y/hqdefault.jpg",
            "duration": "1:03:41"
          },
          {
            "id": "iz1cwUkI1ZY",
            "title": "NIMCET 2027 Doubt And Practice Session | Computer Software | Class 18",
            "thumbnail": "https://i.ytimg.com/vi/iz1cwUkI1ZY/hqdefault.jpg",
            "duration": "1:00:26"
          },
          {
            "id": "o3T8PUlFiuI",
            "title": "NIMCET 2027 Process, Memory and File Management | Computer Software | Class 17",
            "thumbnail": "https://i.ytimg.com/vi/o3T8PUlFiuI/hqdefault.jpg",
            "duration": "1:03:31"
          },
          {
            "id": "9cF4-udEo7Y",
            "title": "NIMCET 2027 Operating System | Computer Software | Class 16",
            "thumbnail": "https://i.ytimg.com/vi/9cF4-udEo7Y/hqdefault.jpg",
            "duration": "1:02:30"
          },
          {
            "id": "VygWoZxSLsw",
            "title": "NIMCET 2027 Ieader Board Quiz | Computer Software | Class 15",
            "thumbnail": "https://i.ytimg.com/vi/VygWoZxSLsw/hqdefault.jpg",
            "duration": "58:26"
          },
          {
            "id": "jGSnB3o1el0",
            "title": "NIMCET 2027 Introduction To Computer Software | Computer Software | Class 14",
            "thumbnail": "https://i.ytimg.com/vi/jGSnB3o1el0/hqdefault.jpg",
            "duration": "1:08:20"
          },
          {
            "id": "LSUfu9DHmXk",
            "title": "NIMCET 2027 | Practice Session | Computer Hardware | Class 13",
            "thumbnail": "https://i.ytimg.com/vi/LSUfu9DHmXk/hqdefault.jpg",
            "duration": "58:45"
          },
          {
            "id": "TcyDxH_mU-g",
            "title": "NIMCET 2027 | System Devices | Computer Hardware | Class 12",
            "thumbnail": "https://i.ytimg.com/vi/TcyDxH_mU-g/hqdefault.jpg",
            "duration": "1:01:45"
          },
          {
            "id": "Av360rw8pd0",
            "title": "NIMCET 2027 | Secondary Storage Devices | Computer Hardware | Class 11",
            "thumbnail": "https://i.ytimg.com/vi/Av360rw8pd0/hqdefault.jpg",
            "duration": "1:04:11"
          },
          {
            "id": "hqQGRAW5M9s",
            "title": "NIMCET 2027 | Primary Memory | Computer Hardware | Class 10",
            "thumbnail": "https://i.ytimg.com/vi/hqQGRAW5M9s/hqdefault.jpg",
            "duration": "1:07:23"
          },
          {
            "id": "M5Rax5e6J7c",
            "title": "NIMCET 2027 | Leaderboard quiz | Computer Hardware | Class 9",
            "thumbnail": "https://i.ytimg.com/vi/M5Rax5e6J7c/hqdefault.jpg",
            "duration": "59:51"
          },
          {
            "id": "DxevYvy4uHk",
            "title": "NIMCET 2027 Output Devices | Computer Hardware | Class 8",
            "thumbnail": "https://i.ytimg.com/vi/DxevYvy4uHk/hqdefault.jpg",
            "duration": "1:06:31"
          },
          {
            "id": "bYxXQbII8hI",
            "title": "NIMCET 2027 INPUT Devices | Computer Hardware | Class 7",
            "thumbnail": "https://i.ytimg.com/vi/bYxXQbII8hI/hqdefault.jpg",
            "duration": "1:15:07"
          },
          {
            "id": "BXeReigk7LE",
            "title": "NIMCET 2027 Computer Organisation | Computer Hardware | Class 6",
            "thumbnail": "https://i.ytimg.com/vi/BXeReigk7LE/hqdefault.jpg",
            "duration": "1:08:41"
          },
          {
            "id": "wGOzb0Sy6gA",
            "title": "NIMCET 2027 Doubt And Question Solving | Computer Fundamentals & Applications | Class 5",
            "thumbnail": "https://i.ytimg.com/vi/wGOzb0Sy6gA/hqdefault.jpg",
            "duration": "1:08:13"
          },
          {
            "id": "qhfsUB9aFFI",
            "title": "NIMCET 2027 Types Of Computers | Computer Fundamentals & Applications | Class 4",
            "thumbnail": "https://i.ytimg.com/vi/qhfsUB9aFFI/hqdefault.jpg",
            "duration": "1:08:46"
          },
          {
            "id": "ks-pB5TvIr4",
            "title": "NIMCET 2027 Evolution And Generation Of Computer | Computer Fundamentals & Applications | Class 3",
            "thumbnail": "https://i.ytimg.com/vi/ks-pB5TvIr4/hqdefault.jpg",
            "duration": "1:03:02"
          },
          {
            "id": "uN-t9j07Tbo",
            "title": "NIMCET 2027 Evolution And Generation Of Computer | Computer Fundamentals & Applications | Class 2",
            "thumbnail": "https://i.ytimg.com/vi/uN-t9j07Tbo/hqdefault.jpg",
            "duration": "1:05:13"
          },
          {
            "id": "7ccONnDQjis",
            "title": "NIMCET 2027 Computer Basics Complete Course | Computer Fundamentals & Applications | Class 1",
            "thumbnail": "https://i.ytimg.com/vi/7ccONnDQjis/hqdefault.jpg",
            "duration": "1:03:30"
          }
        ]
      }
    ]
  },
  {
    "id": "aspire-study",
    "name": "Aspire Study (NIMCET Topper's Factory)",
    "icon": "/images/ASPIRE STUDY.jpg",
    "subscribers": "112K subscribers",
    "playlists": [
      {
        "id": "PL_cnpex93",
        "title": "Aspire Master Mathematics Series",
        "thumbnail": "https://i.ytimg.com/vi/QKNXj3UlBYc/hqdefault.jpg",
        "videoCount": 20,
        "videos": [
          {
            "id": "QKNXj3UlBYc",
            "title": "CUET PG 2026 Complete Coordinate Geometry | Straight Line, Circle, Parabola, Ellipse, Hyperbola",
            "thumbnail": "https://i.ytimg.com/vi/QKNXj3UlBYc/hqdefault.jpg",
            "duration": "2:47:49"
          },
          {
            "id": "-vPD8OulYOQ",
            "title": "NIMCET 2026 Official Notification Out 🔥 Exam Date, Syllabus & Pattern Explained",
            "thumbnail": "https://i.ytimg.com/vi/-vPD8OulYOQ/hqdefault.jpg",
            "duration": "34:03"
          },
          {
            "id": "hk62VGetmjY",
            "title": "NIMCET 2025: Top 10 Important Chapters for Success | NIMCET Important Chapter : NIMCET BEST COACHING",
            "thumbnail": "https://i.ytimg.com/vi/hk62VGetmjY/hqdefault.jpg",
            "duration": "1:03:32"
          },
          {
            "id": "Oq436vX2ryA",
            "title": "MANTHAN Mock Test Series Important Questions for NIMCET 2026 | Expected Questions & Practice Set",
            "thumbnail": "https://i.ytimg.com/vi/Oq436vX2ryA/hqdefault.jpg",
            "duration": "1:45:40"
          },
          {
            "id": "DkBQegsSTeo",
            "title": "NIMCET Mock Test Series Manthan: Important Questions Approach & Problem Solving Techniques",
            "thumbnail": "https://i.ytimg.com/vi/DkBQegsSTeo/hqdefault.jpg",
            "duration": "2:15:12"
          },
          {
            "id": "69Cd5F2YqzQ",
            "title": "NIMCET 2025 Mathematics Limit - One Shot Class for #nimcet mca entrance exam - Questions and Concept",
            "thumbnail": "https://i.ytimg.com/vi/69Cd5F2YqzQ/hqdefault.jpg",
            "duration": "2:20:49"
          },
          {
            "id": "plMXVmmcM-Y",
            "title": "A Personal Journey to NIMCET Success: How AIR-57 Used These Mathematics Books and YouTube Channel",
            "thumbnail": "https://i.ytimg.com/vi/plMXVmmcM-Y/hqdefault.jpg",
            "duration": "5:01"
          },
          {
            "id": "IMhHpwLJm1E",
            "title": "NIMCET 2025 : PARABOLA Important Question | NIMCET Mathematics Lectures | Best NIMCET Coaching #cuet",
            "thumbnail": "https://i.ytimg.com/vi/IMhHpwLJm1E/hqdefault.jpg",
            "duration": "3:43:17"
          },
          {
            "id": "uu9YiLWFR-U",
            "title": "NIMCET 2026 Updated Syllabus - BIGGEST UPDATE NIMCET SYLLABUS CHANGED ",
            "thumbnail": "https://i.ytimg.com/vi/uu9YiLWFR-U/hqdefault.jpg",
            "duration": "38:22"
          },
          {
            "id": "0l6XlfGmCTk",
            "title": "NIMCET 2025 Function Complete Comcepts and Previous Year Questions | nimcet mathematics tutorials",
            "thumbnail": "https://i.ytimg.com/vi/0l6XlfGmCTk/hqdefault.jpg",
            "duration": "2:22:30"
          },
          {
            "id": "8FaE6l8hUyU",
            "title": "NIMCET PYQs Trigonometry 2008-2023 with Tricks and Shortcut - Complete Solution by Top MCA Coaching",
            "thumbnail": "https://i.ytimg.com/vi/8FaE6l8hUyU/hqdefault.jpg",
            "duration": "3:27:29"
          },
          {
            "id": "8Fa8b-BDa4I",
            "title": "CUET PG 2026 Maths | Ellipse & Hyperbola Quick Revision | Conic Sections in One Shot",
            "thumbnail": "https://i.ytimg.com/vi/8Fa8b-BDa4I/hqdefault.jpg",
            "duration": "1:19:31"
          },
          {
            "id": "dmmuXBTm-F8",
            "title": "CUET PG 2026 Calculus Full Revision in One Shot 🔥 Complete Calculus Marathon",
            "thumbnail": "https://i.ytimg.com/vi/dmmuXBTm-F8/hqdefault.jpg",
            "duration": "2:27:48"
          },
          {
            "id": "nrVXucUgQAw",
            "title": "NIMCET PYQs and JEE Previous Year Differentiation 21 - Calculus One Shot - Best NIMCET Coaching",
            "thumbnail": "https://i.ytimg.com/vi/nrVXucUgQAw/hqdefault.jpg",
            "duration": "2:19:20"
          },
          {
            "id": "Ta03-9aLrZI",
            "title": "JEE PYQs Hyperbola for NIMCET Mathematics Preparation By Aspire Study NIMCET Coaching",
            "thumbnail": "https://i.ytimg.com/vi/Ta03-9aLrZI/hqdefault.jpg",
            "duration": "3:06:30"
          },
          {
            "id": "lL8VQebgHjc",
            "title": "CTQ 2.0 NIMCET Preparation Maths : Permutation & Combination II | NIMCET Online / Classroom Coaching",
            "thumbnail": "https://i.ytimg.com/vi/lL8VQebgHjc/hqdefault.jpg",
            "duration": "2:01:26"
          },
          {
            "id": "07JdHY9TxHI",
            "title": "NIMCET Logical Reasoning: Time & Work Made Easy | Short Tricks + Practice",
            "thumbnail": "https://i.ytimg.com/vi/07JdHY9TxHI/hqdefault.jpg",
            "duration": "1:18:28"
          },
          {
            "id": "qUd6N82dLE8",
            "title": "Integration NIMCET and JEE PYQs - Mathematics Preparation by Best NIMCET Coaching Aspire Study 25",
            "thumbnail": "https://i.ytimg.com/vi/qUd6N82dLE8/hqdefault.jpg",
            "duration": "2:28:00"
          },
          {
            "id": "Der1ho1nhqM",
            "title": "NIMCET 2023 Set Theory | NIMCET Online Course",
            "thumbnail": "https://i.ytimg.com/vi/Der1ho1nhqM/hqdefault.jpg",
            "duration": "1:22:30"
          },
          {
            "id": "kFYvRT2ypqs",
            "title": "CUET PG 2025 One Shot Mathematics Complete Algebra by Aspire Study CUET & NIMCET Coaching",
            "thumbnail": "https://i.ytimg.com/vi/kFYvRT2ypqs/hqdefault.jpg",
            "duration": "5:41:42"
          }
        ]
      },
      {
        "id": "PL_2i0leq5",
        "title": "Aspire Computer Course",
        "thumbnail": "https://i.ytimg.com/vi/S-WeuctwA-M/hqdefault.jpg",
        "videoCount": 20,
        "videos": [
          {
            "id": "S-WeuctwA-M",
            "title": "CUET PG 2026 Computer Codes Complete Lecture | BCD, ASCII, EBCDIC, Unicode, Gray Code",
            "thumbnail": "https://i.ytimg.com/vi/S-WeuctwA-M/hqdefault.jpg",
            "duration": "1:13:55"
          },
          {
            "id": "yyrYhIGbbqU",
            "title": "Free NIMCET Computer Course & NIMCET Topper's Strategy - Smart Preparation in 30 Days -",
            "thumbnail": "https://i.ytimg.com/vi/yyrYhIGbbqU/hqdefault.jpg",
            "duration": "45:33"
          },
          {
            "id": "8c-uv_xQONI",
            "title": "Best YouTube channels for NIMCET preparation | Free resources for NIMCET exams",
            "thumbnail": "https://i.ytimg.com/vi/8c-uv_xQONI/hqdefault.jpg",
            "duration": "6:26"
          },
          {
            "id": "geZZ8pGETkI",
            "title": "NIMCET 2024 : Free NIMCET Computer Course for Aspire Study Lovers | Best NIMCET Coaching",
            "thumbnail": "https://i.ytimg.com/vi/geZZ8pGETkI/hqdefault.jpg",
            "duration": "16:41"
          },
          {
            "id": "uOL15Me2YXY",
            "title": "CUET PG 2025 : Digital Fundamental Computer Class Cuet Pg Computer | Cuet PG 2025 Computer",
            "thumbnail": "https://i.ytimg.com/vi/uOL15Me2YXY/hqdefault.jpg",
            "duration": "2:06:11"
          },
          {
            "id": "FHsAabdHNFI",
            "title": "CUET PG 2026 Full Computer Last Moment Smart Revision | OS + Data Structure + Digital | Shivam Sir",
            "thumbnail": "https://i.ytimg.com/vi/FHsAabdHNFI/hqdefault.jpg",
            "duration": "2:49:36"
          },
          {
            "id": "imxtB2k0rqc",
            "title": "Computer Free Lectures NIMCET 2024 - Important Questions by Best NIMCET Coaching Aspire Study",
            "thumbnail": "https://i.ytimg.com/vi/imxtB2k0rqc/hqdefault.jpg",
            "duration": "58:56"
          },
          {
            "id": "KlyvwP0gM7U",
            "title": "Data Structures: Stack, Infix, Postfix (CUET PG 2026 & NIMCET Prep)",
            "thumbnail": "https://i.ytimg.com/vi/KlyvwP0gM7U/hqdefault.jpg",
            "duration": "1:19:23"
          },
          {
            "id": "G5jyeQlMVz0",
            "title": "CUET PG 2026 Complete Algebra Marathon | Revision for MCA Entrance | Important Questions & Concepts",
            "thumbnail": "https://i.ytimg.com/vi/G5jyeQlMVz0/hqdefault.jpg",
            "duration": "2:26:42"
          },
          {
            "id": "8FfoKR7Ri5k",
            "title": "CUET PG OPERATING SYSTEM MCA Computer Science 2025 Lecture in the basis of CUET Syllabus SCQP09",
            "thumbnail": "https://i.ytimg.com/vi/8FfoKR7Ri5k/hqdefault.jpg",
            "duration": "1:56:21"
          },
          {
            "id": "bp0e5I3sN5s",
            "title": "Batch 2 Class1 : NIMCET Study Material by Aspire Study",
            "thumbnail": "https://i.ytimg.com/vi/bp0e5I3sN5s/hqdefault.jpg",
            "duration": "59:05"
          },
          {
            "id": "VWfg-ck8wUE",
            "title": "Number System (NIMCET Computer 1) - 2020",
            "thumbnail": "https://i.ytimg.com/vi/VWfg-ck8wUE/hqdefault.jpg",
            "duration": "51:05"
          },
          {
            "id": "4s9XJ2OmZL0",
            "title": "CUET PG 2025 Digital Fundamental Different Codes in Computer | CUET COMPUTER SCQP 09 MCA",
            "thumbnail": "https://i.ytimg.com/vi/4s9XJ2OmZL0/hqdefault.jpg",
            "duration": "2:17:05"
          },
          {
            "id": "lL8VQebgHjc",
            "title": "CTQ 2.0 NIMCET Preparation Maths : Permutation & Combination II | NIMCET Online / Classroom Coaching",
            "thumbnail": "https://i.ytimg.com/vi/lL8VQebgHjc/hqdefault.jpg",
            "duration": "2:01:26"
          },
          {
            "id": "pSbadnCiu3I",
            "title": "Data Structure - Tree - JNU COMPUTER CLASS",
            "thumbnail": "https://i.ytimg.com/vi/pSbadnCiu3I/hqdefault.jpg",
            "duration": "1:14:11"
          },
          {
            "id": "oAVl--Uha0M",
            "title": "CTQ 2.0 NIMCET Coordinate Straight Line PYQs and Important concepts by NIMCET Coaching Aspire Study",
            "thumbnail": "https://i.ytimg.com/vi/oAVl--Uha0M/hqdefault.jpg",
            "duration": "1:59:16"
          },
          {
            "id": "Der1ho1nhqM",
            "title": "NIMCET 2023 Set Theory | NIMCET Online Course",
            "thumbnail": "https://i.ytimg.com/vi/Der1ho1nhqM/hqdefault.jpg",
            "duration": "1:22:30"
          },
          {
            "id": "TEOQOCks45g",
            "title": "Coordinate : Ellipse  NIMCET Topic wise Class | Aspire Study MCA Online Coaching",
            "thumbnail": "https://i.ytimg.com/vi/TEOQOCks45g/hqdefault.jpg",
            "duration": "1:05:00"
          },
          {
            "id": "dG-RI5lX-gI",
            "title": "NIMCET 2023 Test Series Analysis - Mock Test 13 - Best NIMCET Coaching & CUET MCA",
            "thumbnail": "https://i.ytimg.com/vi/dG-RI5lX-gI/hqdefault.jpg",
            "duration": "1:33:46"
          },
          {
            "id": "EwM7s3dzAIE",
            "title": "New NIMCET 2024 & 2025 Online & Classroom Batch Announcement - Best NIMCET Online & Offline Coaching",
            "thumbnail": "https://i.ytimg.com/vi/EwM7s3dzAIE/hqdefault.jpg",
            "duration": "1:18:10"
          }
        ]
      }
    ]
  },
  {
    "id": "acme-academy",
    "name": "ACME ACADEMY (NIMCET-CUET)",
    "icon": "/images/ACME.jpg",
    "subscribers": "24.9K subscribers",
    "playlists": [
      {
        "id": "PL_2legliz",
        "title": "ACME 30 Days Special Challenge",
        "thumbnail": "https://i.ytimg.com/vi/oGgEs-yfbLw/hqdefault.jpg",
        "videoCount": 20,
        "videos": [
          {
            "id": "oGgEs-yfbLw",
            "title": "Complete Logical Reasoning Revision One-Shot | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/oGgEs-yfbLw/hqdefault.jpg",
            "duration": "3:08:01"
          },
          {
            "id": "6FX_DNkNYkc",
            "title": "Syllogism One Shot Part-01 | Logical Reasoning | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/6FX_DNkNYkc/hqdefault.jpg",
            "duration": "1:35:07"
          },
          {
            "id": "_Dr-G7Li8AI",
            "title": "One-Shot Calendar | #Calendar Concept Short-Tricks | NIMCET 2023 Banking IBPS Clerk IIT-JEE #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/_Dr-G7Li8AI/hqdefault.jpg",
            "duration": "1:10:01"
          },
          {
            "id": "MyXS3r_VUMQ",
            "title": "Syllogism One Shot Part-02 | Logical Reasoning | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/MyXS3r_VUMQ/hqdefault.jpg",
            "duration": "1:39:11"
          },
          {
            "id": "xmCFMgYVvTM",
            "title": "Logical Reasoning One-Shot - 04 | Sequence | Coding Decoding | inequality | Analogy | Classification",
            "thumbnail": "https://i.ytimg.com/vi/xmCFMgYVvTM/hqdefault.jpg",
            "duration": "1:46:32"
          },
          {
            "id": "PMPgHs4KUgk",
            "title": "NIMCET Computer K-MAP (Boolean Function) | One-Shot | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/PMPgHs4KUgk/hqdefault.jpg",
            "duration": "1:27:52"
          },
          {
            "id": "X0R8uTd6ASc",
            "title": "One-Shot Blood Relation || Blood Relation Concept Short-Tricks || NIMCET Banking IBPS Clerk iit jee",
            "thumbnail": "https://i.ytimg.com/vi/X0R8uTd6ASc/hqdefault.jpg",
            "duration": "1:08:51"
          },
          {
            "id": "N9v5ZVyUF4Q",
            "title": "NIMCET 2019 Logical Reasoning Solution with Short Tricks | RBC Day 5 | For NIMCET 2024 Students",
            "thumbnail": "https://i.ytimg.com/vi/N9v5ZVyUF4Q/hqdefault.jpg",
            "duration": "2:01:19"
          },
          {
            "id": "5YmlpBXNOeg",
            "title": "NIMCET 2023 Logical Reasoning  Solution with Short tricks | RBC  Day 2| For NIMCET 2024 Students",
            "thumbnail": "https://i.ytimg.com/vi/5YmlpBXNOeg/hqdefault.jpg",
            "duration": "1:36:35"
          },
          {
            "id": "bf_XeEbSDE4",
            "title": "🔥Complete Time & Work in One Shot 🔥 | Full Concept with short trick | NIMCET Banking IBPS iit jee",
            "thumbnail": "https://i.ytimg.com/vi/bf_XeEbSDE4/hqdefault.jpg",
            "duration": "1:25:54"
          },
          {
            "id": "2GBrkkjPyyo",
            "title": "Complete LR CUET PG PYQs in One Class 🔥 | 2022–2025 PYQs Solution | CUET PG 2026  #cuetpg  #cuet2026",
            "thumbnail": "https://i.ytimg.com/vi/2GBrkkjPyyo/hqdefault.jpg",
            "duration": "2:44:46"
          },
          {
            "id": "KBcuz4T1X5Y",
            "title": "🔥Complete Direction & Distance in Just 30 Minutes🔥| Full Concept | NIMCET Banking IBPS iit jee",
            "thumbnail": "https://i.ytimg.com/vi/KBcuz4T1X5Y/hqdefault.jpg",
            "duration": "37:25"
          },
          {
            "id": "OqU2w1HyEkY",
            "title": "NIMCET 2020 Logical Reasoning Solution with Short Tricks | RBC Day 5 | For NIMCET 2024 Students",
            "thumbnail": "https://i.ytimg.com/vi/OqU2w1HyEkY/hqdefault.jpg",
            "duration": "1:44:44"
          },
          {
            "id": "9grP3GWEoZM",
            "title": "NIMCET 2025 Reasoning - Syllogism in One Session | Concept & Questions | NIMCET Reasoning | PW",
            "thumbnail": "https://i.ytimg.com/vi/9grP3GWEoZM/hqdefault.jpg",
            "duration": "48:11"
          },
          {
            "id": "SM2X7gQSxNY",
            "title": "Permutation & Combination One Shot | MIQs + IIT Mains PYQs | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/SM2X7gQSxNY/hqdefault.jpg",
            "duration": "2:49:51"
          },
          {
            "id": "efSnw-CrB1U",
            "title": "🔥Clock One Shot 🔥| Complete Concepts and Short-Tricks | NIMCET, CUET, BANKING IBPS SBI IIT-JEE",
            "thumbnail": "https://i.ytimg.com/vi/efSnw-CrB1U/hqdefault.jpg",
            "duration": "59:21"
          },
          {
            "id": "aZZuzPnR_2I",
            "title": "🔥Problems On Ages in One-shot🔥| Short-Tricks | NIMCET | CUET | MCA Exams | SSC | RAILWAY | BANK",
            "thumbnail": "https://i.ytimg.com/vi/aZZuzPnR_2I/hqdefault.jpg",
            "duration": "50:58"
          },
          {
            "id": "YCnOe4EoDHs",
            "title": "Quantitative Aptitude Marathon - 02 | Time & Work | Work & Wages | Pipe & Cistern | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/YCnOe4EoDHs/hqdefault.jpg",
            "duration": "2:54:46"
          },
          {
            "id": "ln2EHbdpkgE",
            "title": "Binomial Theorem | One Shot | Basic To Advance Level | NIMCET & CUET 2024 - 2025 #nimcet2024 #cuet",
            "thumbnail": "https://i.ytimg.com/vi/ln2EHbdpkgE/hqdefault.jpg",
            "duration": "2:29:56"
          },
          {
            "id": "QLldECvVcAw",
            "title": "NIMCET 2024 COMPUTER LECTURE 03 | Gray Code ASCII Code | Short Trick for Arithmetic on Number System",
            "thumbnail": "https://i.ytimg.com/vi/QLldECvVcAw/hqdefault.jpg",
            "duration": "1:16:00"
          }
        ]
      },
      {
        "id": "PL_rof9219",
        "title": "ACME PYQ Series",
        "thumbnail": "https://i.ytimg.com/vi/VC3SzEwXq5I/hqdefault.jpg",
        "videoCount": 20,
        "videos": [
          {
            "id": "VC3SzEwXq5I",
            "title": "🔥Set Theory NIMCET PYQs From 2008-2022🔥 ||  Short-Tricks Solution || nimcet cuet mca iit-jee nit",
            "thumbnail": "https://i.ytimg.com/vi/VC3SzEwXq5I/hqdefault.jpg",
            "duration": "1:21:01"
          },
          {
            "id": "zHaQHjTmCVg",
            "title": "CUET PG LR PYQs 2022–2025 🔥 Series, Missing & Wrong Number | 100% Expected Questions 2026 #cuet2026",
            "thumbnail": "https://i.ytimg.com/vi/zHaQHjTmCVg/hqdefault.jpg",
            "duration": "38:25"
          },
          {
            "id": "vUUpEKDo02E",
            "title": "Quadratic Equation | NIMCET PYQs 2008-2023 | One-Shot | Short-Tricks with Proper Concepts | #nimcet",
            "thumbnail": "https://i.ytimg.com/vi/vUUpEKDo02E/hqdefault.jpg",
            "duration": "1:43:39"
          },
          {
            "id": "mS9e0rZwzNk",
            "title": "Point Straight Line PSL All NIMCET PYQs 2008 to 2023",
            "thumbnail": "https://i.ytimg.com/vi/mS9e0rZwzNk/hqdefault.jpg",
            "duration": "1:28:11"
          },
          {
            "id": "xMiRz7Uzivo",
            "title": "Straight Line & PSL IIT Mains PYQs - Concept & Practice | NIMCET 2024 #bestcoaching #nimcet2025",
            "thumbnail": "https://i.ytimg.com/vi/xMiRz7Uzivo/hqdefault.jpg",
            "duration": "3:09:55"
          },
          {
            "id": "a8vIkQKk8SM",
            "title": "🔥Sequence Series NIMCET PYQs From 2008-2022🔥 ||  Short-Tricks Solution || #nimcet #cuet #mca #iitjee",
            "thumbnail": "https://i.ytimg.com/vi/a8vIkQKk8SM/hqdefault.jpg",
            "duration": "1:24:51"
          },
          {
            "id": "PYkBS-R95rQ",
            "title": "Integral Calculus - Complete NIMCET PYQs 2008 to 2022 | Basic to Advance Level | #nimcet2023 #cuet",
            "thumbnail": "https://i.ytimg.com/vi/PYkBS-R95rQ/hqdefault.jpg",
            "duration": "2:30:37"
          },
          {
            "id": "2GBrkkjPyyo",
            "title": "Complete LR CUET PG PYQs in One Class 🔥 | 2022–2025 PYQs Solution | CUET PG 2026  #cuetpg  #cuet2026",
            "thumbnail": "https://i.ytimg.com/vi/2GBrkkjPyyo/hqdefault.jpg",
            "duration": "2:44:46"
          },
          {
            "id": "b6qlvCuDAmM",
            "title": "ACME MOCK TEST -09 for NIMCET 2022  | Live Discussion | India's Most Trustable Institute for NIMCET",
            "thumbnail": "https://i.ytimg.com/vi/b6qlvCuDAmM/hqdefault.jpg",
            "duration": "1:35:16"
          },
          {
            "id": "AX1g11KgCCU",
            "title": "Straight line JEE MAIN 2024 and 2023 PYQs #nimcet2025",
            "thumbnail": "https://i.ytimg.com/vi/AX1g11KgCCU/hqdefault.jpg",
            "duration": "1:32:51"
          },
          {
            "id": "Yipv-M-Q40c",
            "title": "🔥 NIMCET 2026 Trigonometry Most Important Questions | Score Booster Session-01 by #acmeacademy ",
            "thumbnail": "https://i.ytimg.com/vi/Yipv-M-Q40c/hqdefault.jpg",
            "duration": "1:49:45"
          },
          {
            "id": "-DKeKpKDShE",
            "title": "NIMCET 2024 Solution | Best Approach to get Top Rank in NIMCET-2025 #nimcet2025 #bestcoaching",
            "thumbnail": "https://i.ytimg.com/vi/-DKeKpKDShE/hqdefault.jpg",
            "duration": "2:16:20"
          },
          {
            "id": "cFZnTvDhFsQ",
            "title": "🔥Permutation & Combination NIMCET PYQs From 2008-2022 Solutions🔥|| Short-Tricks || CUET IIT-JEE NIT",
            "thumbnail": "https://i.ytimg.com/vi/cFZnTvDhFsQ/hqdefault.jpg",
            "duration": "1:11:01"
          },
          {
            "id": "68tY2vPpGYY",
            "title": "One Shot - Matrix & Determinant - NIMCET PYQs 2008 to 2023 | NIMCET & CUET 2024/2025/2026",
            "thumbnail": "https://i.ytimg.com/vi/68tY2vPpGYY/hqdefault.jpg",
            "duration": "1:38:16"
          },
          {
            "id": "GGaKkJFS7YM",
            "title": "NIMCET 2024 COMPUTER LECTURE 09 | NIMCET PYQ - K Map | Computer memory and full form | IIT JEE NIT",
            "thumbnail": "https://i.ytimg.com/vi/GGaKkJFS7YM/hqdefault.jpg",
            "duration": "1:42:14"
          },
          {
            "id": "bBydnBkN8dc",
            "title": "Function in One Shot | Short-Tricks | NIMCET CUET IIT-JEE Class 12",
            "thumbnail": "https://i.ytimg.com/vi/bBydnBkN8dc/hqdefault.jpg",
            "duration": "1:35:00"
          },
          {
            "id": "pny_Kos6yW4",
            "title": "NIMCET 2023 Memory-Based Questions Solution Part-01 | Analysis | Cutoff #nimcet2023 #nimcet2024",
            "thumbnail": "https://i.ytimg.com/vi/pny_Kos6yW4/hqdefault.jpg",
            "duration": "1:21:28"
          },
          {
            "id": "qLkgED_FEmY",
            "title": "Probability One-shot Part-1 | NIMCET PYQs From 2008-2022 Solutions | Short-Tricks | CUET IIT-JEE NIT",
            "thumbnail": "https://i.ytimg.com/vi/qLkgED_FEmY/hqdefault.jpg",
            "duration": "1:22:41"
          },
          {
            "id": "-DvIPwSlXV4",
            "title": "Co-Ordinate Geometry Complete Revision Mathematics One-Shot | NIMCET 2024",
            "thumbnail": "https://i.ytimg.com/vi/-DvIPwSlXV4/hqdefault.jpg",
            "duration": "3:36:46"
          },
          {
            "id": "BVMks6LA2f4",
            "title": "Height & Distance 🔥 | Full Concept + PYQs | Most Expected Questions for NIMCET & CUET 2026 🚀",
            "thumbnail": "https://i.ytimg.com/vi/BVMks6LA2f4/hqdefault.jpg",
            "duration": "2:09:53"
          }
        ]
      }
    ]
  },
  {
    "id": "sybsc-cs",
    "name": "SYBSC CS (Computer Science)",
    "icon": "https://ui-avatars.com/api/?name=CS&background=4f46e5&color=fff&rounded=true&bold=true",
    "subscribers": "Curated Playlists",
    "playlists": [
      {
        "id": "PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU",
        "title": "Data Structures & Algorithms",
        "thumbnail": "https://i.ytimg.com/vi/AT14lCXuMKI/hqdefault.jpg",
        "videoCount": 121,
        "videos": [
          {
            "id": "AT14lCXuMKI",
            "title": "1.1 Arrays in Data Structure | Declaration, Initialization, Memory representation",
            "thumbnail": "https://i.ytimg.com/vi/AT14lCXuMKI/hqdefault.jpg",
            "duration": "22:38"
          },
          {
            "id": "Bnjbun-hiBk",
            "title": "1.2 Array Operations - Traversal, Insertion | Explanation with C Program | DSA Course",
            "thumbnail": "https://i.ytimg.com/vi/Bnjbun-hiBk/hqdefault.jpg",
            "duration": "28:51"
          },
          {
            "id": "CMbpZK_xqoc",
            "title": "1.3 Array Operations | Deletion from Array | Explanation with Code | Data Structure",
            "thumbnail": "https://i.ytimg.com/vi/CMbpZK_xqoc/hqdefault.jpg",
            "duration": "14:59"
          },
          {
            "id": "4Rll-_e9-0M",
            "title": "1.4 Pointers and Arrays | Data structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/4Rll-_e9-0M/hqdefault.jpg",
            "duration": "25:05"
          },
          {
            "id": "KDQXUysHLL8",
            "title": "1.5 Introduction to Two Dimensional (2D) Arrays | Implementation of 2D Arrays |Memory representation",
            "thumbnail": "https://i.ytimg.com/vi/KDQXUysHLL8/hqdefault.jpg",
            "duration": "37:44"
          },
          {
            "id": "tw-qWGG8y5g",
            "title": "1.6 Pointers and 2-D Arrays | Two dimensional Array | Data Structures & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/tw-qWGG8y5g/hqdefault.jpg",
            "duration": "24:49"
          },
          {
            "id": "dmb1i4oN5oE",
            "title": "2.1 Introduction to Linked List | Need of Linked List | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/dmb1i4oN5oE/hqdefault.jpg",
            "duration": "22:11"
          },
          {
            "id": "DWpVGpNfDmM",
            "title": "2.2 Types of Linked List in Data Structures | DSA Full Course",
            "thumbnail": "https://i.ytimg.com/vi/DWpVGpNfDmM/hqdefault.jpg",
            "duration": "13:15"
          },
          {
            "id": "qauEA64G1Ds",
            "title": "2.3 Arrays vs Linked List | Data structures",
            "thumbnail": "https://i.ytimg.com/vi/qauEA64G1Ds/hqdefault.jpg",
            "duration": "21:20"
          },
          {
            "id": "6wXZ_m3SbEs",
            "title": "2.4 Linked List Implementation in C/C++ | Creation and Display | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/6wXZ_m3SbEs/hqdefault.jpg",
            "duration": "29:01"
          },
          {
            "id": "dq3F3e9o2DM",
            "title": "2.5 Insertion of a Node in Linked List(at Beginning,End,Specified Position)with Code | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/dq3F3e9o2DM/hqdefault.jpg",
            "duration": "27:07"
          },
          {
            "id": "ClvYytk5Rlg",
            "title": "2.6 Deletion of a node from Linked List (from beginning, end, specified position) | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/ClvYytk5Rlg/hqdefault.jpg",
            "duration": "25:54"
          },
          {
            "id": "SbGRuk38MvI",
            "title": "2.7 Find length of Linked List- Iterative approach | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/SbGRuk38MvI/hqdefault.jpg",
            "duration": "5:56"
          },
          {
            "id": "Tk_fi5l8cag",
            "title": "2.8 Reverse a Linked List - Iterative Method | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/Tk_fi5l8cag/hqdefault.jpg",
            "duration": "18:44"
          },
          {
            "id": "nquQ_fYGGA4",
            "title": "2.9 Introduction to Doubly Linked List in Data structures | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/nquQ_fYGGA4/hqdefault.jpg",
            "duration": "8:54"
          },
          {
            "id": "H8-IuKKiQeo",
            "title": "2.10 Implementation of Doubly Linked List - Data Structures",
            "thumbnail": "https://i.ytimg.com/vi/H8-IuKKiQeo/hqdefault.jpg",
            "duration": "21:14"
          },
          {
            "id": "v4szCPs9yEY",
            "title": "2.11 Insertion in Doubly Linked List(beginning, end, specific position) | Data Structures",
            "thumbnail": "https://i.ytimg.com/vi/v4szCPs9yEY/hqdefault.jpg",
            "duration": "35:15"
          },
          {
            "id": "7yNUXcOcHwE",
            "title": "2.12 Deletion from Doubly Linked List (beginning,end,specific position) | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/7yNUXcOcHwE/hqdefault.jpg",
            "duration": "22:05"
          },
          {
            "id": "_6JI9XdO8nM",
            "title": "2.13 Reverse a Doubly Linked List | Data Structures & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/_6JI9XdO8nM/hqdefault.jpg",
            "duration": "19:34"
          },
          {
            "id": "fmfx1C4TTxw",
            "title": "2.14 Circular Linked List in Data Structure | Creation and Display | DSA Course",
            "thumbnail": "https://i.ytimg.com/vi/fmfx1C4TTxw/hqdefault.jpg",
            "duration": "21:30"
          },
          {
            "id": "jsTybZ5qSNE",
            "title": "2.15 Implementation of Circular linked list in C | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/jsTybZ5qSNE/hqdefault.jpg",
            "duration": "27:49"
          },
          {
            "id": "ReGglEXEH08",
            "title": "2.16 Insertion in Circular Linked List | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/ReGglEXEH08/hqdefault.jpg",
            "duration": "19:45"
          },
          {
            "id": "EkE6RHuMx3I",
            "title": "2.17 Deletion of a Node from Circular Linked List(beginning, end, given position) | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/EkE6RHuMx3I/hqdefault.jpg",
            "duration": "23:58"
          },
          {
            "id": "xvAoleV706Q",
            "title": "2.18 Reverse a Circular Linked List | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/xvAoleV706Q/hqdefault.jpg",
            "duration": "17:32"
          },
          {
            "id": "eBCTtS_sptM",
            "title": "2.19 Implementation of Doubly Circular Linked List| Creation and Display | Data Structures",
            "thumbnail": "https://i.ytimg.com/vi/eBCTtS_sptM/hqdefault.jpg",
            "duration": "20:27"
          },
          {
            "id": "Fa958fGdgx0",
            "title": "2.20 Insertion in Doubly Circular Linked List | Data Structure & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/Fa958fGdgx0/hqdefault.jpg",
            "duration": "25:49"
          },
          {
            "id": "ElQxT6hDeNE",
            "title": "2.21 Deletion from Doubly Circular Linked List | Data Structure & Algorithm Course",
            "thumbnail": "https://i.ytimg.com/vi/ElQxT6hDeNE/hqdefault.jpg",
            "duration": "21:17"
          },
          {
            "id": "bxRVz8zklWM",
            "title": "3.1 Stack in Data Structure | Introduction to Stack | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/bxRVz8zklWM/hqdefault.jpg",
            "duration": "17:40"
          },
          {
            "id": "VmsTAVpz0xo",
            "title": "3.2 Implementation of Stack using Array | Data Structure and Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/VmsTAVpz0xo/hqdefault.jpg",
            "duration": "17:27"
          },
          {
            "id": "T_UXDTy23DQ",
            "title": "3.3 Stack implementation using Linked List | Data Structures and Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/T_UXDTy23DQ/hqdefault.jpg",
            "duration": "27:01"
          },
          {
            "id": "RY4GkLahbCI",
            "title": "3.4 Infix Prefix and Postfix expressions | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/RY4GkLahbCI/hqdefault.jpg",
            "duration": "14:14"
          },
          {
            "id": "TB7qzDgX-pI",
            "title": "3.5 Infix to Postfix Conversion Rules using Stack | Data structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/TB7qzDgX-pI/hqdefault.jpg",
            "duration": "12:33"
          },
          {
            "id": "PAceaOSnxQs",
            "title": "3.6 Infix to Postfix using Stack | Data Structure and Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/PAceaOSnxQs/hqdefault.jpg",
            "duration": "20:10"
          },
          {
            "id": "YHSj87pgjF8",
            "title": "3.7 Infix to Postfix conversion using Stack | Data structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/YHSj87pgjF8/hqdefault.jpg",
            "duration": "15:57"
          },
          {
            "id": "8QxlrRws9OI",
            "title": "3.8 Infix to Prefix using Stack | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/8QxlrRws9OI/hqdefault.jpg",
            "duration": "24:05"
          },
          {
            "id": "o6vj5l_W2h8",
            "title": "3.9 Evaluation of Prefix and Postfix expressions using Stack | Data Structures",
            "thumbnail": "https://i.ytimg.com/vi/o6vj5l_W2h8/hqdefault.jpg",
            "duration": "21:03"
          },
          {
            "id": "u3paQa8KXu0",
            "title": "3.10 Postfix Expression Evaluation using Stack | Data Structures and Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/u3paQa8KXu0/hqdefault.jpg",
            "duration": "11:02"
          },
          {
            "id": "1zqgyoZzda4",
            "title": "3.11 Prefix to Infix Conversion | Postfix to Infix Conversion | Data structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/1zqgyoZzda4/hqdefault.jpg",
            "duration": "10:27"
          },
          {
            "id": "2Z6g3kNymd0",
            "title": "3.12 Expression Trees | Binary Expression Tree | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/2Z6g3kNymd0/hqdefault.jpg",
            "duration": "13:17"
          },
          {
            "id": "WHs-wSo33MM",
            "title": "3.13 Expression Tree from Postfix | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/WHs-wSo33MM/hqdefault.jpg",
            "duration": "10:05"
          },
          {
            "id": "zp6pBNbUB2U",
            "title": "4.1 Queue in Data Structure | Introduction to Queue | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/zp6pBNbUB2U/hqdefault.jpg",
            "duration": "20:19"
          },
          {
            "id": "YqrFeU90Coo",
            "title": "4.2 Implementation of Queue using Arrays | Data Structures & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/YqrFeU90Coo/hqdefault.jpg",
            "duration": "23:06"
          },
          {
            "id": "RN1wzY_tnYU",
            "title": "4.3 Queue Implementation using Linked List in C | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/RN1wzY_tnYU/hqdefault.jpg",
            "duration": "19:47"
          },
          {
            "id": "dn01XST9-bI",
            "title": "4.4 Circular Queue in Data Structure | Circular Queue using Arrays in C | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/dn01XST9-bI/hqdefault.jpg",
            "duration": "24:19"
          },
          {
            "id": "40Ttkii9NPA",
            "title": "4.5 Circular Queue in Data Structure | Circular Queue using Linked List | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/40Ttkii9NPA/hqdefault.jpg",
            "duration": "28:56"
          },
          {
            "id": "EFO7bbFcOMw",
            "title": "4.6 Implement Queue using Stack in C| Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/EFO7bbFcOMw/hqdefault.jpg",
            "duration": "29:06"
          },
          {
            "id": "pqg0SOPRlJ4",
            "title": "4.7 DEQUE in Data Structure | Introduction to DEQue - Double Ended Queue",
            "thumbnail": "https://i.ytimg.com/vi/pqg0SOPRlJ4/hqdefault.jpg",
            "duration": "12:45"
          },
          {
            "id": "WJres9mgiAk",
            "title": "4.8 Implementation of DEQUE using Circular Array | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/WJres9mgiAk/hqdefault.jpg",
            "duration": "36:37"
          },
          {
            "id": "YAdLFsTG70w",
            "title": "5.1 Tree in Data Structure | Introduction to Trees | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/YAdLFsTG70w/hqdefault.jpg",
            "duration": "29:17"
          },
          {
            "id": "vvey2QCs98o",
            "title": "5.2 Binary Tree in Data Structure| Types of Binary Tree| Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/vvey2QCs98o/hqdefault.jpg",
            "duration": "24:11"
          },
          {
            "id": "6vt3PFRC11E",
            "title": "5.3 Binary Tree Implementation in C Program | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/6vt3PFRC11E/hqdefault.jpg",
            "duration": "24:37"
          },
          {
            "id": "zDlTxrEwxvg",
            "title": "5.4 Binary Tree Representation |Array representation of Binary Tree | Data Structure",
            "thumbnail": "https://i.ytimg.com/vi/zDlTxrEwxvg/hqdefault.jpg",
            "duration": "17:50"
          },
          {
            "id": "-b2lciNd2L4",
            "title": "5.5 Binary Tree Traversals (Inorder, Preorder and Postorder) | Data structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/-b2lciNd2L4/hqdefault.jpg",
            "duration": "11:07"
          },
          {
            "id": "e_Wv_pH4Se8",
            "title": "5.6 Binary Tree traversal | Preorder, Inorder, Postorder | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/e_Wv_pH4Se8/hqdefault.jpg",
            "duration": "20:13"
          },
          {
            "id": "PoBGyrIWisE",
            "title": "5.7 Construct Binary Tree from Preorder and Inorder Traversal | Example | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/PoBGyrIWisE/hqdefault.jpg",
            "duration": "9:45"
          },
          {
            "id": "s5XRtcud35E",
            "title": "5.8 Construct Binary Tree from Postorder and Inorder with example | Data structures Course",
            "thumbnail": "https://i.ytimg.com/vi/s5XRtcud35E/hqdefault.jpg",
            "duration": "7:34"
          },
          {
            "id": "5lWJpTEnyow",
            "title": "5.9 Construct Binary Tree from Preorder and Postorder traversal | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/5lWJpTEnyow/hqdefault.jpg",
            "duration": "19:00"
          },
          {
            "id": "cySVml6e_Fc",
            "title": "5.10 Binary Search Trees (BST) - Insertion and Deletion | DSA Full Course",
            "thumbnail": "https://i.ytimg.com/vi/cySVml6e_Fc/hqdefault.jpg",
            "duration": "16:41"
          },
          {
            "id": "GW63gMgfeS8",
            "title": "5.11 Construct Binary Search Tree(BST) from Preorder example |Data Structures & Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/GW63gMgfeS8/hqdefault.jpg",
            "duration": "8:58"
          },
          {
            "id": "RttBwUVWfV8",
            "title": "5.12 Construct Binary Search Tree(BST) from Postorder Traversal | Data structures",
            "thumbnail": "https://i.ytimg.com/vi/RttBwUVWfV8/hqdefault.jpg",
            "duration": "11:27"
          },
          {
            "id": "YWqla0UX-38",
            "title": "5.13 AVL Tree - Insertion, Rotations(LL, RR, LR, RL) with Example | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/YWqla0UX-38/hqdefault.jpg",
            "duration": "24:30"
          },
          {
            "id": "_8qqlVH5NC0",
            "title": "5.14 AVL Tree Insertion | with Solved Example | Data Structures & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/_8qqlVH5NC0/hqdefault.jpg",
            "duration": "26:25"
          },
          {
            "id": "LXdi_4kSd1o",
            "title": "5.15 AVL Tree Deletion in Data structures | with Example | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/LXdi_4kSd1o/hqdefault.jpg",
            "duration": "15:02"
          },
          {
            "id": "3RQtq7PDHog",
            "title": "5.16 Red Black tree | Introduction to Red Black trees | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/3RQtq7PDHog/hqdefault.jpg",
            "duration": "33:00"
          },
          {
            "id": "qA02XWRTBdw",
            "title": "5.17 Red Black Tree Insertion | Insertion Algorithm | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/qA02XWRTBdw/hqdefault.jpg",
            "duration": "27:41"
          },
          {
            "id": "w5cvkTXY0vQ",
            "title": "5.18 Red Black Tree Deletion | DSA Tutorials for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/w5cvkTXY0vQ/hqdefault.jpg",
            "duration": "1:03:05"
          },
          {
            "id": "qMmqOHr75b8",
            "title": "5.19 Splay Tree Introduction | Data structure & Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/qMmqOHr75b8/hqdefault.jpg",
            "duration": "28:32"
          },
          {
            "id": "1HeIZNP3w4A",
            "title": "5.20 Splay Tree Insertion | Data structure",
            "thumbnail": "https://i.ytimg.com/vi/1HeIZNP3w4A/hqdefault.jpg",
            "duration": "34:26"
          },
          {
            "id": "ewRSYHStdSA",
            "title": "5.21 Splay Trees Deletion | Bottom-up Splaying | Data Structure & Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/ewRSYHStdSA/hqdefault.jpg",
            "duration": "13:24"
          },
          {
            "id": "MumJoiP84J0",
            "title": "5.22 Splay Tree Deletion | Top Down Splaying | Data Structure & Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/MumJoiP84J0/hqdefault.jpg",
            "duration": "20:44"
          },
          {
            "id": "94ErZ5K8XZg",
            "title": "5.23 Introduction to B-Trees | Data Structures & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/94ErZ5K8XZg/hqdefault.jpg",
            "duration": "9:43"
          },
          {
            "id": "Ay2AbTk_QEg",
            "title": "5.24 Insertion in B-tree of Order 3 | B-Tree Example | Data structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/Ay2AbTk_QEg/hqdefault.jpg",
            "duration": "9:51"
          },
          {
            "id": "c7hXEFs69Jw",
            "title": "5.25 Insertion in B-Tree of Order 5 | Data structures and algorithms Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/c7hXEFs69Jw/hqdefault.jpg",
            "duration": "15:57"
          },
          {
            "id": "asRbo5HWpxc",
            "title": "5.26 Insertion in B-Tree of Order 5 with Given Alphabets | Data structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/asRbo5HWpxc/hqdefault.jpg",
            "duration": "17:40"
          },
          {
            "id": "aNU9XYYCHu8",
            "title": "5.27 Insertion in B-Tree of Order 4 (Data Structure)",
            "thumbnail": "https://i.ytimg.com/vi/aNU9XYYCHu8/hqdefault.jpg",
            "duration": "15:23"
          },
          {
            "id": "GKa_t7fF8o0",
            "title": "5.28 B-Tree Deletion in Data Structures | DSA Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/GKa_t7fF8o0/hqdefault.jpg",
            "duration": "28:04"
          },
          {
            "id": "DqcZLulVJ0M",
            "title": "5.29 B+ Tree Insertion | B+ Tree Creation example | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/DqcZLulVJ0M/hqdefault.jpg",
            "duration": "18:37"
          },
          {
            "id": "pGOdeCpuwpI",
            "title": "5.30 B+ Tree Deletion| with example |Data structure & Algorithm Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/pGOdeCpuwpI/hqdefault.jpg",
            "duration": "16:16"
          },
          {
            "id": "bJnoBLL8AAg",
            "title": "5.31 B+ Tree Insertion | Create B+ Tree of Order 5 | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/bJnoBLL8AAg/hqdefault.jpg",
            "duration": "11:56"
          },
          {
            "id": "5hPfm_uqXmw",
            "title": "6.1 Graph Representation in Data Structure(Graph Theory)|Adjacency Matrix and Adjacency List",
            "thumbnail": "https://i.ytimg.com/vi/5hPfm_uqXmw/hqdefault.jpg",
            "duration": "12:12"
          },
          {
            "id": "vf-cxgUXcMk",
            "title": "6.2 BFS and DFS Graph Traversals| Breadth First Search and Depth First Search | Data structures",
            "thumbnail": "https://i.ytimg.com/vi/vf-cxgUXcMk/hqdefault.jpg",
            "duration": "20:27"
          },
          {
            "id": "wm6qRWGjvkA",
            "title": "6.3 Types of Edges in DFS | Edge Classification | Data Structures and Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/wm6qRWGjvkA/hqdefault.jpg",
            "duration": "25:53"
          },
          {
            "id": "vNhvBrc02G4",
            "title": "6.4 Minimum Spanning Tree | Properties of MST | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/vNhvBrc02G4/hqdefault.jpg",
            "duration": "15:58"
          },
          {
            "id": "ZtZaR7EcI5Y",
            "title": "6.5 Prim's Algorithm for Minimum Spanning Tree | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/ZtZaR7EcI5Y/hqdefault.jpg",
            "duration": "10:22"
          },
          {
            "id": "EjVHtpWkIho",
            "title": "6.6 Kruskals Algorithm for Minimum Spanning Tree- Greedy method | Data structures",
            "thumbnail": "https://i.ytimg.com/vi/EjVHtpWkIho/hqdefault.jpg",
            "duration": "9:11"
          },
          {
            "id": "71SJL5lOOzY",
            "title": "6.7 Minimum spanning Tree(MST) | UGC NET(Computer Science) Practice Question with Solution",
            "thumbnail": "https://i.ytimg.com/vi/71SJL5lOOzY/hqdefault.jpg",
            "duration": "7:33"
          },
          {
            "id": "AK7BuT5MgU0",
            "title": "6.8 Cycle detection in Directed Graph |Data Structures and Algorithms Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/AK7BuT5MgU0/hqdefault.jpg",
            "duration": "10:36"
          },
          {
            "id": "vXrv3kruvwE",
            "title": "6.9 Detect Cycle in Undirected Graph | Data Structures and Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/vXrv3kruvwE/hqdefault.jpg",
            "duration": "6:35"
          },
          {
            "id": "dis_c84ejhQ",
            "title": "6.10 Topological Sorting (with Examples) | How to find all Topological Orderings of a Graph",
            "thumbnail": "https://i.ytimg.com/vi/dis_c84ejhQ/hqdefault.jpg",
            "duration": "14:18"
          },
          {
            "id": "9esCn0awd5k",
            "title": "6.11 Connected Components |How to find Connected Components in Graph | Graph Theory",
            "thumbnail": "https://i.ytimg.com/vi/9esCn0awd5k/hqdefault.jpg",
            "duration": "20:37"
          },
          {
            "id": "CsGP_s_3GWg",
            "title": "6.12 Bridges(Cut Edge) in a Graph | Find All Bridges in a Graph | Graph Theory",
            "thumbnail": "https://i.ytimg.com/vi/CsGP_s_3GWg/hqdefault.jpg",
            "duration": "20:54"
          },
          {
            "id": "smHnz2RHJBY",
            "title": "6.13 Dijkstra Algorithm | Single Source Shortest Path| Greedy Method",
            "thumbnail": "https://i.ytimg.com/vi/smHnz2RHJBY/hqdefault.jpg",
            "duration": "34:36"
          },
          {
            "id": "KudAWAMiQog",
            "title": "6.14 Bellman Ford Algorithm-Single Source Shortest Path | Dynamic Programming",
            "thumbnail": "https://i.ytimg.com/vi/KudAWAMiQog/hqdefault.jpg",
            "duration": "15:43"
          },
          {
            "id": "Gc4mWrmJBsw",
            "title": "6.15 Floyd Warshall Algorithm All Pair Shortest Path algorithm | Data Structures and Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/Gc4mWrmJBsw/hqdefault.jpg",
            "duration": "31:23"
          },
          {
            "id": "C46QfTjVCNU",
            "title": "7.1 Linear Search Algorithm | Linear Search in C | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/C46QfTjVCNU/hqdefault.jpg",
            "duration": "15:09"
          },
          {
            "id": "V_T5NuccwRA",
            "title": "7.2 What is Binary Search | Binary Search Algorithm with example | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/V_T5NuccwRA/hqdefault.jpg",
            "duration": "23:30"
          },
          {
            "id": "RpPJi1_FRNc",
            "title": "Introduction to Sorting Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/RpPJi1_FRNc/hqdefault.jpg",
            "duration": "28:47"
          },
          {
            "id": "o4bAoo_gFBU",
            "title": "7.3 Bubble Sort Algorithm| Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/o4bAoo_gFBU/hqdefault.jpg",
            "duration": "35:36"
          },
          {
            "id": "yCxV0kBpA6M",
            "title": "7.4 Insertion Sort Algorithm |Explanation with C Program| Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/yCxV0kBpA6M/hqdefault.jpg",
            "duration": "28:13"
          },
          {
            "id": "9oWd4VJOwr0",
            "title": "7.5 Selection Sort in Data Structure | Selection Sort Algorithm with C Program",
            "thumbnail": "https://i.ytimg.com/vi/9oWd4VJOwr0/hqdefault.jpg",
            "duration": "17:49"
          },
          {
            "id": "QN9hnmAgmOc",
            "title": "7.6 Quick Sort in Data Structure | Sorting Algorithm | DSA Full Course",
            "thumbnail": "https://i.ytimg.com/vi/QN9hnmAgmOc/hqdefault.jpg",
            "duration": "24:43"
          },
          {
            "id": "jlHkDBEumP0",
            "title": "7.7 Merge Sort in Data Structure | Sorting Algorithms| DSA Full Course",
            "thumbnail": "https://i.ytimg.com/vi/jlHkDBEumP0/hqdefault.jpg",
            "duration": "35:28"
          },
          {
            "id": "NEtwJASLU8Q",
            "title": "7.8 Max Heap Insertion and Deletion | Heap Tree Insertion and Deletion with example| Data Structure",
            "thumbnail": "https://i.ytimg.com/vi/NEtwJASLU8Q/hqdefault.jpg",
            "duration": "34:28"
          },
          {
            "id": "Q_eia3jC9Ts",
            "title": "7.9 Heap Sort | Heapify Method | Build Max Heap Algorithm | Sorting Algorithms",
            "thumbnail": "https://i.ytimg.com/vi/Q_eia3jC9Ts/hqdefault.jpg",
            "duration": "46:03"
          },
          {
            "id": "9crZRd8GPWM",
            "title": "7.11 Shell Sort | Sorting Algorithms | Full explanation with Code | DSA Course",
            "thumbnail": "https://i.ytimg.com/vi/9crZRd8GPWM/hqdefault.jpg",
            "duration": "34:07"
          },
          {
            "id": "pEJiGC-ObQE",
            "title": "7.12 Counting Sort (Analysis and Code) | Easiest Explanation | Data Structure Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/pEJiGC-ObQE/hqdefault.jpg",
            "duration": "31:40"
          },
          {
            "id": "Il45xNUHGp0",
            "title": "7.13 Radix Sort - Easiest explanation with Code | Sorting Algorithms | Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/Il45xNUHGp0/hqdefault.jpg",
            "duration": "34:13"
          },
          {
            "id": "zeMa9sg-VJM",
            "title": "8.1 Hashing Techniques to Resolve Collision| Separate Chaining and Linear Probing | Data structure",
            "thumbnail": "https://i.ytimg.com/vi/zeMa9sg-VJM/hqdefault.jpg",
            "duration": "25:51"
          },
          {
            "id": "dxrLtf-Fybk",
            "title": "8.2 Hashing - Quadratic Probing | Collision Resolution Technique | Data structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/dxrLtf-Fybk/hqdefault.jpg",
            "duration": "15:58"
          },
          {
            "id": "AYcsTOeFVas",
            "title": "8.3 Double Hashing | Collision Resolution Technique | Data Structures and algorithms",
            "thumbnail": "https://i.ytimg.com/vi/AYcsTOeFVas/hqdefault.jpg",
            "duration": "26:52"
          },
          {
            "id": "saofdNsZiYY",
            "title": "9.1 Huffman Coding -Greedy Method |Data Structures Tutorials",
            "thumbnail": "https://i.ytimg.com/vi/saofdNsZiYY/hqdefault.jpg",
            "duration": "34:05"
          },
          {
            "id": "u_yLtJCjzb0",
            "title": "9.2 Huffman Coding with Probabilities | UGC NET Previous Year Question",
            "thumbnail": "https://i.ytimg.com/vi/u_yLtJCjzb0/hqdefault.jpg",
            "duration": "15:23"
          },
          {
            "id": "IwuAjXyatow",
            "title": "Complete DSA and Java Course for Placement | Early Bird Offer Inside #coding #java #dsa",
            "thumbnail": "https://i.ytimg.com/vi/IwuAjXyatow/hqdefault.jpg",
            "duration": "1:01"
          },
          {
            "id": "0eK-K-feNzM",
            "title": "Exclusive | Only 3 Days are left !!",
            "thumbnail": "https://i.ytimg.com/vi/0eK-K-feNzM/hqdefault.jpg",
            "duration": "6:52"
          },
          {
            "id": "zxEJrDB8Gcg",
            "title": "Introduction to Dynamic Programming | Greedy vs DP",
            "thumbnail": "https://i.ytimg.com/vi/zxEJrDB8Gcg/hqdefault.jpg",
            "duration": "29:20"
          },
          {
            "id": "CCso7BRt3Nw",
            "title": "Dynamic Programming Introduction| Memoization | Tabulation | Space Optimization",
            "thumbnail": "https://i.ytimg.com/vi/CCso7BRt3Nw/hqdefault.jpg",
            "duration": "46:11"
          },
          {
            "id": "WRoz58oOO7o",
            "title": "Fibonacci Number | Recursion + Memoization | Tabulation | DP Series | LeetCode 509",
            "thumbnail": "https://i.ytimg.com/vi/WRoz58oOO7o/hqdefault.jpg",
            "duration": "14:15"
          },
          {
            "id": "Yb6E6HAujEw",
            "title": "LEETCODE 70 - Climbing Stairs | 4 Approaches | DP Series",
            "thumbnail": "https://i.ytimg.com/vi/Yb6E6HAujEw/hqdefault.jpg",
            "duration": "36:14"
          },
          {
            "id": "MXiG4Y86Bqo",
            "title": "LEETCODE 746 - Min Cost Climbing Stairs | Recursive| Memoization | Tabulation | Space Optimization",
            "thumbnail": "https://i.ytimg.com/vi/MXiG4Y86Bqo/hqdefault.jpg",
            "duration": "56:17"
          },
          {
            "id": "j_8aaBO9eA8",
            "title": "Recursion vs Dynamic Programming | DP Series #Lec6",
            "thumbnail": "https://i.ytimg.com/vi/j_8aaBO9eA8/hqdefault.jpg",
            "duration": "12:13"
          },
          {
            "id": "hI-orzRUQcI",
            "title": "Types of Knapsack | Dynamic Programming | #7",
            "thumbnail": "https://i.ytimg.com/vi/hI-orzRUQcI/hqdefault.jpg",
            "duration": "6:21"
          }
        ]
      },
      {
        "id": "PLi7snlZMKRsZTJ9vnIZ9DNLxDrmd74z2U",
        "title": "Computational Geometry",
        "thumbnail": "https://i.ytimg.com/vi/A0DerMXE8Ls/hqdefault.jpg",
        "videoCount": 31,
        "videos": [
          {
            "id": "A0DerMXE8Ls",
            "title": "Ch1v1: TYBSc/SYBCS (Computational geometry)",
            "thumbnail": "https://i.ytimg.com/vi/A0DerMXE8Ls/hqdefault.jpg",
            "duration": "28:46"
          },
          {
            "id": "VAF1g5hRKyo",
            "title": "Ch1v2: TYBSc/SYBCS (Computational geometry)",
            "thumbnail": "https://i.ytimg.com/vi/VAF1g5hRKyo/hqdefault.jpg",
            "duration": "26:32"
          },
          {
            "id": "_QcGmyKcKYU",
            "title": "Ch1v3: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/_QcGmyKcKYU/hqdefault.jpg",
            "duration": "39:57"
          },
          {
            "id": "Im80W9W80iA",
            "title": "Ch1v4: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/Im80W9W80iA/hqdefault.jpg",
            "duration": "42:44"
          },
          {
            "id": "opKZB58mC_k",
            "title": "Ch1v5: TYBSc/SYBCS(Computational geometry)",
            "thumbnail": "https://i.ytimg.com/vi/opKZB58mC_k/hqdefault.jpg",
            "duration": "47:30"
          },
          {
            "id": "8GIVNfPHIHU",
            "title": "Ch1v6: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/8GIVNfPHIHU/hqdefault.jpg",
            "duration": "39:51"
          },
          {
            "id": "InH4hcxogDQ",
            "title": "Ch1v7: TYBSc/SYBCS (Computational geometry)",
            "thumbnail": "https://i.ytimg.com/vi/InH4hcxogDQ/hqdefault.jpg",
            "duration": "36:51"
          },
          {
            "id": "vQRRiPJGaFA",
            "title": "Ch1v8: TYBSc/SYBCS (Computational geometry)",
            "thumbnail": "https://i.ytimg.com/vi/vQRRiPJGaFA/hqdefault.jpg",
            "duration": "30:56"
          },
          {
            "id": "ZOy-66E6GB8",
            "title": "Ch1v9: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/ZOy-66E6GB8/hqdefault.jpg",
            "duration": "23:48"
          },
          {
            "id": "kWPlL5ex0BU",
            "title": "Ch1v10: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/kWPlL5ex0BU/hqdefault.jpg",
            "duration": "31:24"
          },
          {
            "id": "dNhLC3FBuz0",
            "title": "Ch1v11: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/dNhLC3FBuz0/hqdefault.jpg",
            "duration": "19:40"
          },
          {
            "id": "v78hIODWF9w",
            "title": "Ch2v1:TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/v78hIODWF9w/hqdefault.jpg",
            "duration": "48:21"
          },
          {
            "id": "DgMONicfVR4",
            "title": "Ch2v2: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/DgMONicfVR4/hqdefault.jpg",
            "duration": "24:41"
          },
          {
            "id": "v6pzdiNVXHI",
            "title": "Ch2v3: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/v6pzdiNVXHI/hqdefault.jpg",
            "duration": "30:30"
          },
          {
            "id": "PXKJMwqe_i4",
            "title": "Ch2v4: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/PXKJMwqe_i4/hqdefault.jpg",
            "duration": "33:48"
          },
          {
            "id": "8dehOYyZ_TA",
            "title": "Ch2v5: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/8dehOYyZ_TA/hqdefault.jpg",
            "duration": "21:03"
          },
          {
            "id": "himQg5OMy6o",
            "title": "Ch2v6: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/himQg5OMy6o/hqdefault.jpg",
            "duration": "41:02"
          },
          {
            "id": "Q1tjnS3ClEM",
            "title": "Ch2v7: TYBSc/SYBCS(Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/Q1tjnS3ClEM/hqdefault.jpg",
            "duration": "26:36"
          },
          {
            "id": "xBuoePYGnwc",
            "title": "Ch2v8: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/xBuoePYGnwc/hqdefault.jpg",
            "duration": "23:45"
          },
          {
            "id": "fMtZqzWSOVs",
            "title": "Ch2v9: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/fMtZqzWSOVs/hqdefault.jpg",
            "duration": "32:26"
          },
          {
            "id": "oNSv0ZbGOrE",
            "title": "Ch2v10: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/oNSv0ZbGOrE/hqdefault.jpg",
            "duration": "40:42"
          },
          {
            "id": "KJQZinE8MHU",
            "title": "Ch2v11: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/KJQZinE8MHU/hqdefault.jpg",
            "duration": "16:58"
          },
          {
            "id": "byjKb9Odv0o",
            "title": "Ch2v12: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/byjKb9Odv0o/hqdefault.jpg",
            "duration": "20:14"
          },
          {
            "id": "zq6_mGCNHx8",
            "title": "Ch3v1: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/zq6_mGCNHx8/hqdefault.jpg",
            "duration": "31:56"
          },
          {
            "id": "0tnx0Ia4KWk",
            "title": "Ch3v2: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/0tnx0Ia4KWk/hqdefault.jpg",
            "duration": "23:17"
          },
          {
            "id": "vA3lUefLanA",
            "title": "Ch3v3: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/vA3lUefLanA/hqdefault.jpg",
            "duration": "19:56"
          },
          {
            "id": "AM6mRocUF3s",
            "title": "Ch3v4: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/AM6mRocUF3s/hqdefault.jpg",
            "duration": "28:21"
          },
          {
            "id": "CnzALjdriSc",
            "title": "Ch3v5: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/CnzALjdriSc/hqdefault.jpg",
            "duration": "31:24"
          },
          {
            "id": "BxCOHTiQtxg",
            "title": "Ch3v6: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/BxCOHTiQtxg/hqdefault.jpg",
            "duration": "33:33"
          },
          {
            "id": "Lxf4inBI4_Y",
            "title": "Ch4v1: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/Lxf4inBI4_Y/hqdefault.jpg",
            "duration": "25:50"
          },
          {
            "id": "nsFkw7Sp5Q0",
            "title": "Ch4v2: TYBSc/SYBCS (Computational Geometry)",
            "thumbnail": "https://i.ytimg.com/vi/nsFkw7Sp5Q0/hqdefault.jpg",
            "duration": "26:26"
          }
        ]
      },
      {
        "id": "PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y",
        "title": "DBMS (Gate Smashers)",
        "thumbnail": "https://i.ytimg.com/vi/kBdlM6hNDAE/hqdefault.jpg",
        "videoCount": 140,
        "videos": [
          {
            "id": "kBdlM6hNDAE",
            "title": "Lec-1: DBMS Syllabus for GATE, UGCNET, NIELIT, DSSSB etc.| Full DBMS for College/University Students",
            "thumbnail": "https://i.ytimg.com/vi/kBdlM6hNDAE/hqdefault.jpg",
            "duration": "18:04"
          },
          {
            "id": "3EJlovevfcA",
            "title": "Lec-2: Introduction to DBMS (Database Management System) With Real life examples | What is DBMS",
            "thumbnail": "https://i.ytimg.com/vi/3EJlovevfcA/hqdefault.jpg",
            "duration": "12:00"
          },
          {
            "id": "ZtVw2iuFI2w",
            "title": "Lec-3: File System vs DBMS | Disadvantages of File System | DBMS Advantages",
            "thumbnail": "https://i.ytimg.com/vi/ZtVw2iuFI2w/hqdefault.jpg",
            "duration": "13:00"
          },
          {
            "id": "VyvTabQHevw",
            "title": "Lec-4: 2 tier and 3 tier Architecture with real life examples | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/VyvTabQHevw/hqdefault.jpg",
            "duration": "12:57"
          },
          {
            "id": "pDX4NR4eY3A",
            "title": "Lec-5: What is Schema | How to define Schema | Database management system in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/pDX4NR4eY3A/hqdefault.jpg",
            "duration": "4:34"
          },
          {
            "id": "5fs1ldO6B5c",
            "title": "Lec-6: Three Schema Architecture | Three Level of Abstraction | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/5fs1ldO6B5c/hqdefault.jpg",
            "duration": "15:25"
          },
          {
            "id": "upUSGUSK5k0",
            "title": "Lec-7: What is Data Independence | Logical vs. Physical Independence | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/upUSGUSK5k0/hqdefault.jpg",
            "duration": "10:22"
          },
          {
            "id": "YTJdBA9wZro",
            "title": "Lec-8: Integrity Constraints in Database with Examples",
            "thumbnail": "https://i.ytimg.com/vi/YTJdBA9wZro/hqdefault.jpg",
            "duration": "7:14"
          },
          {
            "id": "mMxjKFiIKxs",
            "title": "Lec-9: What is CANDIDATE KEY and PRIMARY key | Full Concept | Most suitable examples | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/mMxjKFiIKxs/hqdefault.jpg",
            "duration": "5:12"
          },
          {
            "id": "Tp37HXfekNo",
            "title": "Lec-10: What is Primary Key in DBMS | Primary Key with Examples in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/Tp37HXfekNo/hqdefault.jpg",
            "duration": "11:31"
          },
          {
            "id": "UyqpQ3D2yCw",
            "title": "Lec-11: Foreign Key in DBMS | Full Concept with examples | DBMS in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/UyqpQ3D2yCw/hqdefault.jpg",
            "duration": "8:43"
          },
          {
            "id": "DM2lAomoDrg",
            "title": "Lec-12: Insert, Update & Delete from Foreign Key table | Referential Integrity",
            "thumbnail": "https://i.ytimg.com/vi/DM2lAomoDrg/hqdefault.jpg",
            "duration": "18:19"
          },
          {
            "id": "KknAgz0xGSU",
            "title": "Lec-13: Question on Foreign Key | ये Question Competition Exams में अक्सर पूछा गया है",
            "thumbnail": "https://i.ytimg.com/vi/KknAgz0xGSU/hqdefault.jpg",
            "duration": "8:44"
          },
          {
            "id": "Br2FInlVKcs",
            "title": "Lec-14: Foreign Key🔑 with On Delete Cascade with Execution",
            "thumbnail": "https://i.ytimg.com/vi/Br2FInlVKcs/hqdefault.jpg",
            "duration": "5:34"
          },
          {
            "id": "QQqGfScdlzA",
            "title": "Lec-15: Super key in DBMS in HINDI | ये Question Competition Exams में अक्सर पूछा गया है",
            "thumbnail": "https://i.ytimg.com/vi/QQqGfScdlzA/hqdefault.jpg",
            "duration": "9:42"
          },
          {
            "id": "gbVev8RuZLg",
            "title": "Lec-16: Introduction to ER model | ER Model क्या है",
            "thumbnail": "https://i.ytimg.com/vi/gbVev8RuZLg/hqdefault.jpg",
            "duration": "8:32"
          },
          {
            "id": "WEo3g6Ir-vA",
            "title": "Lec-17: Types of Attributes in ER Model | Full Concept | DBMS in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/WEo3g6Ir-vA/hqdefault.jpg",
            "duration": "14:02"
          },
          {
            "id": "s6MH7f3SnsY",
            "title": "Lec-18: One to One relationship in DBMS in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/s6MH7f3SnsY/hqdefault.jpg",
            "duration": "16:44"
          },
          {
            "id": "rZxETdO_KUQ",
            "title": "Lec-19: One to Many Relationship in DBMS in Hindi | 1-M Relationship",
            "thumbnail": "https://i.ytimg.com/vi/rZxETdO_KUQ/hqdefault.jpg",
            "duration": "13:59"
          },
          {
            "id": "onR_sLhbZ4w",
            "title": "Lec-20: Many to Many Relationship in DBMS | M-N Relationship",
            "thumbnail": "https://i.ytimg.com/vi/onR_sLhbZ4w/hqdefault.jpg",
            "duration": "10:47"
          },
          {
            "id": "QP1w30bgcH0",
            "title": "Lec-21:Introduction to Weak Entity Set with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/QP1w30bgcH0/hqdefault.jpg",
            "duration": "11:47"
          },
          {
            "id": "Nxdq8RZ7Ayg",
            "title": "Lec-22:Question on Minimize tables in ER Model | ये Question Competition Exams में अक्सर पूछा गया है",
            "thumbnail": "https://i.ytimg.com/vi/Nxdq8RZ7Ayg/hqdefault.jpg",
            "duration": "5:38"
          },
          {
            "id": "ibRwG8Pm-vI",
            "title": "Lec-23: Important Question explanation on ER Model | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/ibRwG8Pm-vI/hqdefault.jpg",
            "duration": "8:44"
          },
          {
            "id": "5GDTIUVlHB8",
            "title": "Lec-24: Introduction to Normalization | Insertion, Deletion & Updation Anomaly",
            "thumbnail": "https://i.ytimg.com/vi/5GDTIUVlHB8/hqdefault.jpg",
            "duration": "12:51"
          },
          {
            "id": "NlgZy30Dv9A",
            "title": "Lec-25: First Normal form in DBMS in HINDI | 1st Normal form क्या होती है ?",
            "thumbnail": "https://i.ytimg.com/vi/NlgZy30Dv9A/hqdefault.jpg",
            "duration": "8:29"
          },
          {
            "id": "bSdvM_0hzgc",
            "title": "Lec-26: Finding Closure of Functional dependency in DBMS | Easiest & Simplest way",
            "thumbnail": "https://i.ytimg.com/vi/bSdvM_0hzgc/hqdefault.jpg",
            "duration": "17:46"
          },
          {
            "id": "qn5neFBpU40",
            "title": "Lec-27: Functional Dependency & its properties in DBMS in HINDI",
            "thumbnail": "https://i.ytimg.com/vi/qn5neFBpU40/hqdefault.jpg",
            "duration": "17:09"
          },
          {
            "id": "tkbAA--wKOc",
            "title": "Lec-28: Second Normal Form | 2NF | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/tkbAA--wKOc/hqdefault.jpg",
            "duration": "18:00"
          },
          {
            "id": "IeSai2JVm78",
            "title": "Lec-29: Third Normal Form in dbms with examples in Hindi | Normalization",
            "thumbnail": "https://i.ytimg.com/vi/IeSai2JVm78/hqdefault.jpg",
            "duration": "16:26"
          },
          {
            "id": "mf_PbWPo7VM",
            "title": "Lec-30: Boyce Codd Normal Form #BCNF #DBMS #Normalization with best examples",
            "thumbnail": "https://i.ytimg.com/vi/mf_PbWPo7VM/hqdefault.jpg",
            "duration": "6:48"
          },
          {
            "id": "qwI0oe3-g9g",
            "title": "Lec-31: BCNF Always Ensures Dependency Preserving Decomposition?? Normalization Examples",
            "thumbnail": "https://i.ytimg.com/vi/qwI0oe3-g9g/hqdefault.jpg",
            "duration": "10:04"
          },
          {
            "id": "Sabwow_e2-M",
            "title": "Lec-32: Lossless and Lossy Decomposition| Fifth (5th) Normal Form | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/Sabwow_e2-M/hqdefault.jpg",
            "duration": "22:17"
          },
          {
            "id": "EGEwkad_llA",
            "title": "Lec-33: All Normal Forms with Real life examples | 1NF 2NF 3NF BCNF 4NF 5NF | All in One",
            "thumbnail": "https://i.ytimg.com/vi/EGEwkad_llA/hqdefault.jpg",
            "duration": "11:15"
          },
          {
            "id": "sS-LJMTVVj8",
            "title": "Lec-34: Minimal Cover in DBMS With Example | Canonical cover",
            "thumbnail": "https://i.ytimg.com/vi/sS-LJMTVVj8/hqdefault.jpg",
            "duration": "9:09"
          },
          {
            "id": "4h8VoRnRvnE",
            "title": "Lec-35: Practice Question on Normalization | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/4h8VoRnRvnE/hqdefault.jpg",
            "duration": "20:08"
          },
          {
            "id": "wTJjpH2RUcQ",
            "title": "Lec-36: How to find out the Normal form of a Relation | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/wTJjpH2RUcQ/hqdefault.jpg",
            "duration": "24:03"
          },
          {
            "id": "1yUkun2r0N4",
            "title": "Lec-37: How to Solve Normalization Questions | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/1yUkun2r0N4/hqdefault.jpg",
            "duration": "9:21"
          },
          {
            "id": "EFdvRm5nse0",
            "title": "Lec-38: Important Question Explanation on Normalization",
            "thumbnail": "https://i.ytimg.com/vi/EFdvRm5nse0/hqdefault.jpg",
            "duration": "19:28"
          },
          {
            "id": "vYsVVM4TOLk",
            "title": "Lec-39: Important Question on Normalization (Schemas) Explanation | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/vYsVVM4TOLk/hqdefault.jpg",
            "duration": "6:53"
          },
          {
            "id": "eIXC6NfKno4",
            "title": "Lec-40: Cover and Equivalence of Functional Dependencies | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/eIXC6NfKno4/hqdefault.jpg",
            "duration": "13:24"
          },
          {
            "id": "0oeap0QDslY",
            "title": "Lec-41: Dependency Preserving Decomposition in DBMS with Examples in Hindi | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/0oeap0QDslY/hqdefault.jpg",
            "duration": "10:51"
          },
          {
            "id": "jxENwUU9j7w",
            "title": "Lec-42: Dependency Preserving Decomposition in DBMS | Example 2 in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/jxENwUU9j7w/hqdefault.jpg",
            "duration": "7:20"
          },
          {
            "id": "zYH-e6tUYbw",
            "title": "Lec-43: Introduction to Joins and its types | Need of Joins with example | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/zYH-e6tUYbw/hqdefault.jpg",
            "duration": "10:41"
          },
          {
            "id": "jRxEjmjIIFs",
            "title": "Lec-44: Natural Join operation with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/jRxEjmjIIFs/hqdefault.jpg",
            "duration": "16:11"
          },
          {
            "id": "6DQpvfdj6EE",
            "title": "Lec-45: Self Join operation with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/6DQpvfdj6EE/hqdefault.jpg",
            "duration": "14:37"
          },
          {
            "id": "lUiPjkOQG9w",
            "title": "Lec-46: Equi Join operation with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/lUiPjkOQG9w/hqdefault.jpg",
            "duration": "14:15"
          },
          {
            "id": "unxn0KnzBzk",
            "title": "Lec-47: Left Outer Join operation with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/unxn0KnzBzk/hqdefault.jpg",
            "duration": "7:48"
          },
          {
            "id": "t7J__TGqoQs",
            "title": "Lec-48: Right Outer Join operation with Example | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/t7J__TGqoQs/hqdefault.jpg",
            "duration": "8:32"
          },
          {
            "id": "Cu9-mNbXkww",
            "title": "Lec-49: Question on Inner, Left, Right & Full Outer Joins Explanation | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/Cu9-mNbXkww/hqdefault.jpg",
            "duration": "4:03"
          },
          {
            "id": "4YilEjkNPrQ",
            "title": "Lec-50: Introduction to Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/4YilEjkNPrQ/hqdefault.jpg",
            "duration": "4:24"
          },
          {
            "id": "G9ixeTIyg8s",
            "title": "Lec-51: Projection in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/G9ixeTIyg8s/hqdefault.jpg",
            "duration": "6:19"
          },
          {
            "id": "2hUVf17DHVs",
            "title": "Lec-52: Selection in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/2hUVf17DHVs/hqdefault.jpg",
            "duration": "6:33"
          },
          {
            "id": "F6MBz_h3Uj8",
            "title": "Lec-53: Cross/Cartesian Product in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/F6MBz_h3Uj8/hqdefault.jpg",
            "duration": "6:18"
          },
          {
            "id": "evDqDiJpw5k",
            "title": "Lec-54: Set Difference in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/evDqDiJpw5k/hqdefault.jpg",
            "duration": "6:03"
          },
          {
            "id": "b0zitqncxP8",
            "title": "Lec-55: Union Operation in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/b0zitqncxP8/hqdefault.jpg",
            "duration": "7:20"
          },
          {
            "id": "lbvCaETL2FI",
            "title": "Lec-56: Division Operation in Relational Algebra | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/lbvCaETL2FI/hqdefault.jpg",
            "duration": "14:43"
          },
          {
            "id": "2Q3B2mrrpAw",
            "title": "Lec-57: Rename Operator in Relational Algebra | Database Management System (DBMS)",
            "thumbnail": "https://i.ytimg.com/vi/2Q3B2mrrpAw/hqdefault.jpg",
            "duration": "13:21"
          },
          {
            "id": "SnsrohgiPo0",
            "title": "Lec-58: Tuple Calculus in DBMS with examples",
            "thumbnail": "https://i.ytimg.com/vi/SnsrohgiPo0/hqdefault.jpg",
            "duration": "16:09"
          },
          {
            "id": "323H_mOOWQ4",
            "title": "Lec-59: Introduction to Structured Query Language | All Points regarding its Features and Syllabus",
            "thumbnail": "https://i.ytimg.com/vi/323H_mOOWQ4/hqdefault.jpg",
            "duration": "12:10"
          },
          {
            "id": "vUj-kUEC_oA",
            "title": "Lec-60: All Types of SQL Commands with Example | DDL, DML, DCL, TCL and CONSTRAINTS | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/vUj-kUEC_oA/hqdefault.jpg",
            "duration": "10:32"
          },
          {
            "id": "R6Ps7aUNPE4",
            "title": "Lec-61: Create table in SQL with execution | SQL for Beginners | Oracle LIVE",
            "thumbnail": "https://i.ytimg.com/vi/R6Ps7aUNPE4/hqdefault.jpg",
            "duration": "7:25"
          },
          {
            "id": "Nsv0MX3IDJE",
            "title": "Lec-62: CREATE Command (DDL) in SQL with Implementation on ORACLE",
            "thumbnail": "https://i.ytimg.com/vi/Nsv0MX3IDJE/hqdefault.jpg",
            "duration": "10:57"
          },
          {
            "id": "NA3b8JRUmww",
            "title": "Lec-63: ALTER Command (DDL) in SQL with Implementation on ORACLE",
            "thumbnail": "https://i.ytimg.com/vi/NA3b8JRUmww/hqdefault.jpg",
            "duration": "13:09"
          },
          {
            "id": "x56CHpL4GBE",
            "title": "Lec-64: Difference between Alter and Update in SQL with examples in Hindi | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/x56CHpL4GBE/hqdefault.jpg",
            "duration": "8:01"
          },
          {
            "id": "_m1aJdD-oD8",
            "title": "Lec-65: Difference between Delete, Drop & Truncate in SQL | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/_m1aJdD-oD8/hqdefault.jpg",
            "duration": "10:19"
          },
          {
            "id": "PcMr6xoundk",
            "title": "Lec-66: Constraints in SQL in Hindi | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/PcMr6xoundk/hqdefault.jpg",
            "duration": "12:01"
          },
          {
            "id": "_yog7h4BokQ",
            "title": "Lec-67: SQL Queries and Subqueries (part-1) | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/_yog7h4BokQ/hqdefault.jpg",
            "duration": "8:58"
          },
          {
            "id": "9lLpe_detTY",
            "title": "Lec-68: SQL Queries and Subqueries (part-2) | 2nd Highest Salary | Nested Queries | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/9lLpe_detTY/hqdefault.jpg",
            "duration": "12:27"
          },
          {
            "id": "apNmMWgFFRg",
            "title": "Lec-69: SQL Queries and Subqueries (part-3) | Group By clause | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/apNmMWgFFRg/hqdefault.jpg",
            "duration": "9:12"
          },
          {
            "id": "0vpzgsIS5Lg",
            "title": "Lec-70: WITH Clause in SQL | SQL CTE (Common Table Expression) | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/0vpzgsIS5Lg/hqdefault.jpg",
            "duration": "9:41"
          },
          {
            "id": "iPEmGpI3OGU",
            "title": "Lec-71: SQL Queries and Subqueries (part-4) | Having clause | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/iPEmGpI3OGU/hqdefault.jpg",
            "duration": "11:02"
          },
          {
            "id": "4uOwq0ASCtc",
            "title": "Lec-72: SQL Queries and Subqueries (part-5) | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/4uOwq0ASCtc/hqdefault.jpg",
            "duration": "11:30"
          },
          {
            "id": "jEqi2tpI4eE",
            "title": "Lec-73: SQL Queries and Subqueries (part-6)| use of IN and Not IN | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/jEqi2tpI4eE/hqdefault.jpg",
            "duration": "9:14"
          },
          {
            "id": "JNCHZlRqZUU",
            "title": "Lec-74: SQL Queries and Subqueries (part-7)| use of IN and Not IN in Subquery | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/JNCHZlRqZUU/hqdefault.jpg",
            "duration": "9:40"
          },
          {
            "id": "wA9GJZcB618",
            "title": "Lec-75: EXIST and NOT EXIST Subqueries(part-8) | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/wA9GJZcB618/hqdefault.jpg",
            "duration": "14:09"
          },
          {
            "id": "iug2vvLQ9B8",
            "title": "Lec-76: Like Command in SQL with example in Hindi | Learn SQL in Easiest Way| DBMS",
            "thumbnail": "https://i.ytimg.com/vi/iug2vvLQ9B8/hqdefault.jpg",
            "duration": "10:42"
          },
          {
            "id": "EDZMYBNj7wM",
            "title": "Lec-77: SEQUENCE in SQL with Syntax & Examples",
            "thumbnail": "https://i.ytimg.com/vi/EDZMYBNj7wM/hqdefault.jpg",
            "duration": "7:05"
          },
          {
            "id": "wP2giPPgwqI",
            "title": "Lec-78: How SQL Query executes?? Order of SQL Query Execution⏳🔄",
            "thumbnail": "https://i.ytimg.com/vi/wP2giPPgwqI/hqdefault.jpg",
            "duration": "7:05"
          },
          {
            "id": "Yr4pHPZCshA",
            "title": "Lec-79: SQL Aggregate Functions - SUM, AVG(n), COUNT, MIN, MAX Functions | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/Yr4pHPZCshA/hqdefault.jpg",
            "duration": "11:21"
          },
          {
            "id": "pn9OI3sSKFE",
            "title": "Lec-80: How Aggregate Functions work on NULL Values | SQL | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/pn9OI3sSKFE/hqdefault.jpg",
            "duration": "7:23"
          },
          {
            "id": "0d419Vo2Po4",
            "title": "Lec-81: Correlated Subquery in SQL with Example | Imp for Placements, GATE, NET & SQL certification",
            "thumbnail": "https://i.ytimg.com/vi/0d419Vo2Po4/hqdefault.jpg",
            "duration": "11:44"
          },
          {
            "id": "kexRg0O2ir4",
            "title": "Lec-82: Non Correlated Subquery in SQL | Imp for Placements, GATE, NET & SQL certification",
            "thumbnail": "https://i.ytimg.com/vi/kexRg0O2ir4/hqdefault.jpg",
            "duration": "18:07"
          },
          {
            "id": "bonJEipf3VU",
            "title": "Lec-83: Difference between Joins, Nested Subquery and Correlated Subquery | Most Imp Concept of SQL",
            "thumbnail": "https://i.ytimg.com/vi/bonJEipf3VU/hqdefault.jpg",
            "duration": "15:57"
          },
          {
            "id": "fh4yBn0oTaM",
            "title": "Lec-84: Find Nth(1st,2nd,3rd....N) Highest Salary in SQL | Imp for Competitive & Placement exam",
            "thumbnail": "https://i.ytimg.com/vi/fh4yBn0oTaM/hqdefault.jpg",
            "duration": "12:54"
          },
          {
            "id": "BKQcn0sLZGM",
            "title": "Lec-85: 3 Imp Questions on SQL basic Concepts | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/BKQcn0sLZGM/hqdefault.jpg",
            "duration": "9:38"
          },
          {
            "id": "iyJxCc9XRxU",
            "title": "Lec-86: Introduction to PL-SQL in DBMS",
            "thumbnail": "https://i.ytimg.com/vi/iyJxCc9XRxU/hqdefault.jpg",
            "duration": "6:25"
          },
          {
            "id": "t5hsV9lC1rU",
            "title": "Lec-87: Introduction to Transaction Concurrency in HINDI | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/t5hsV9lC1rU/hqdefault.jpg",
            "duration": "12:42"
          },
          {
            "id": "-GS0OxFJsYQ",
            "title": "Lec-88: ACID Properties of a Transaction | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/-GS0OxFJsYQ/hqdefault.jpg",
            "duration": "13:58"
          },
          {
            "id": "ObwYFVLB_VI",
            "title": "Lec-89: Transaction States | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/ObwYFVLB_VI/hqdefault.jpg",
            "duration": "11:57"
          },
          {
            "id": "1cbmhsSJRWc",
            "title": "Lec-90: What is Schedule | Serial Vs Parallel Schedule | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/1cbmhsSJRWc/hqdefault.jpg",
            "duration": "10:46"
          },
          {
            "id": "oP8yLMjmszE",
            "title": "Lec-91: All Concurrency Problems | Dirty Read | Incorrect Summary | Lost Update | Phantom Read",
            "thumbnail": "https://i.ytimg.com/vi/oP8yLMjmszE/hqdefault.jpg",
            "duration": "4:57"
          },
          {
            "id": "r_oI0jLqlVY",
            "title": "Lec-92: Write-Read Conflict or Dirty Read Problem | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/r_oI0jLqlVY/hqdefault.jpg",
            "duration": "8:24"
          },
          {
            "id": "vwIeKYGXmjI",
            "title": "Lec-93: Read-Write Conflict or Unrepeatable Read Problem | Database Management System",
            "thumbnail": "https://i.ytimg.com/vi/vwIeKYGXmjI/hqdefault.jpg",
            "duration": "7:44"
          },
          {
            "id": "g2gZKA8E1yA",
            "title": "Lec-94: Irrecoverable Vs Recoverable Schedules in Transactions | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/g2gZKA8E1yA/hqdefault.jpg",
            "duration": "6:09"
          },
          {
            "id": "Fxt1pk5LEBU",
            "title": "Lec-95: Cascading vs Cascadeless Schedule with Example | Recoverability | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/Fxt1pk5LEBU/hqdefault.jpg",
            "duration": "11:33"
          },
          {
            "id": "s8QlJoL1G6w",
            "title": "Lec-96: Introduction to Serializability | Transactions Concurrency and Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/s8QlJoL1G6w/hqdefault.jpg",
            "duration": "9:17"
          },
          {
            "id": "ckqDozxECp0",
            "title": "Lec-97: Conflict Equivalent Schedules with Example | Transaction concurrency and Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/ckqDozxECp0/hqdefault.jpg",
            "duration": "7:20"
          },
          {
            "id": "zv0ba0Iok1Y",
            "title": "Lec-98: Conflict Serializability | Precedence Graph | Transaction | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/zv0ba0Iok1Y/hqdefault.jpg",
            "duration": "12:18"
          },
          {
            "id": "8LKM_RWeroM",
            "title": "Lec-99: Why View Serializability is Used | Introduction to View Serializability | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/8LKM_RWeroM/hqdefault.jpg",
            "duration": "11:24"
          },
          {
            "id": "94C0V7f2zm4",
            "title": "Lec-100:Shared Exclusive Locking Protocol with Example | Concurrency Control | DBMS | Part-1",
            "thumbnail": "https://i.ytimg.com/vi/94C0V7f2zm4/hqdefault.jpg",
            "duration": "6:44"
          },
          {
            "id": "UsqtDD1VriY",
            "title": "Lec-101: Drawbacks in Shared/Exclusive Locking Protocol with Example | Concurrency Control Part-2",
            "thumbnail": "https://i.ytimg.com/vi/UsqtDD1VriY/hqdefault.jpg",
            "duration": "10:59"
          },
          {
            "id": "1pUaEDNLWi4",
            "title": "Lec-102: 2 Phase Locking(2PL) Protocol in Transaction Concurrency Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/1pUaEDNLWi4/hqdefault.jpg",
            "duration": "9:53"
          },
          {
            "id": "pZExswIjVsk",
            "title": "Lec-103: Drawbacks in 2 Phase Locking(2PL) Protocol with examples | Concurrency Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/pZExswIjVsk/hqdefault.jpg",
            "duration": "10:48"
          },
          {
            "id": "z8Yqn91akV8",
            "title": "Lec-104: Strict 2PL, Rigorous 2PL and Conservative 2PLSchedule | 2 Phase Locking in DBMS",
            "thumbnail": "https://i.ytimg.com/vi/z8Yqn91akV8/hqdefault.jpg",
            "duration": "11:30"
          },
          {
            "id": "27NtGV1vNoY",
            "title": "Lec-105: Basic Timestamp Ordering Protocol with Example in Hindi | Concurrency Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/27NtGV1vNoY/hqdefault.jpg",
            "duration": "15:11"
          },
          {
            "id": "h60vaqrXHO8",
            "title": "Lec-106: How to Solve Question on Timestamp Ordering Protocol | Concurrency Control | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/h60vaqrXHO8/hqdefault.jpg",
            "duration": "12:38"
          },
          {
            "id": "E--yzX05_k8",
            "title": "Lec-107: Why Indexing is used | Indexing Beginning | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/E--yzX05_k8/hqdefault.jpg",
            "duration": "10:20"
          },
          {
            "id": "P24LAhp-ap8",
            "title": "Lec-108: Numerical Example on I/O Cost in Indexing | Part-1 | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/P24LAhp-ap8/hqdefault.jpg",
            "duration": "12:27"
          },
          {
            "id": "s_S_MpLoDEM",
            "title": "Lec-109: Numerical Example on I/O Cost in Indexing | Part 2 | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/s_S_MpLoDEM/hqdefault.jpg",
            "duration": "11:45"
          },
          {
            "id": "vjrHiaIfOl8",
            "title": "Lec-110: Types Of Indexes | Most Important Video on Indexing",
            "thumbnail": "https://i.ytimg.com/vi/vjrHiaIfOl8/hqdefault.jpg",
            "duration": "4:38"
          },
          {
            "id": "4E-MGnjMhRw",
            "title": "Lec-111: Primary Index With Example | GATE, PSU and UGC NET | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/4E-MGnjMhRw/hqdefault.jpg",
            "duration": "7:56"
          },
          {
            "id": "UpJ9ICmzaAM",
            "title": "Lec-112: Clustered Index in Database with Example",
            "thumbnail": "https://i.ytimg.com/vi/UpJ9ICmzaAM/hqdefault.jpg",
            "duration": "6:46"
          },
          {
            "id": "Ua08uVgsk4k",
            "title": "Lec-113: Secondary Index in Database with Example | Multilevel Indexing",
            "thumbnail": "https://i.ytimg.com/vi/Ua08uVgsk4k/hqdefault.jpg",
            "duration": "13:04"
          },
          {
            "id": "KcApkM5WYGw",
            "title": "Lec-114: Introduction to B-Tree and its Structure | Block Pointer, Record Pointer, Key",
            "thumbnail": "https://i.ytimg.com/vi/KcApkM5WYGw/hqdefault.jpg",
            "duration": "10:13"
          },
          {
            "id": "YUtUNlLNB5c",
            "title": "Lec-115: Insertion in B-Tree with example in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/YUtUNlLNB5c/hqdefault.jpg",
            "duration": "12:48"
          },
          {
            "id": "yGSHbjA4w0o",
            "title": "Lec-116: How to find Order of B-Tree | Imp Question on B-Tree",
            "thumbnail": "https://i.ytimg.com/vi/yGSHbjA4w0o/hqdefault.jpg",
            "duration": "11:15"
          },
          {
            "id": "BwUvgG29fPc",
            "title": "Lec-117: Difference b/w B-Tree & B+Tree in Hindi with examples",
            "thumbnail": "https://i.ytimg.com/vi/BwUvgG29fPc/hqdefault.jpg",
            "duration": "14:58"
          },
          {
            "id": "V-ayKf1CWQE",
            "title": "Lec-118: Order of B+ Tree | Order of Leaf Node & Non Leaf Node in B+Tree",
            "thumbnail": "https://i.ytimg.com/vi/V-ayKf1CWQE/hqdefault.jpg",
            "duration": "10:02"
          },
          {
            "id": "47LvbDGD4cc",
            "title": "Lec-119: Immediate Database Modification in DBMS | Log Based Recovery Methods",
            "thumbnail": "https://i.ytimg.com/vi/47LvbDGD4cc/hqdefault.jpg",
            "duration": "6:19"
          },
          {
            "id": "0YhOYqPeq0g",
            "title": "Lec-120: Deferred Database Modification in DBMS | Log Based Recovery | Imp for UGC NET and KVS",
            "thumbnail": "https://i.ytimg.com/vi/0YhOYqPeq0g/hqdefault.jpg",
            "duration": "10:30"
          },
          {
            "id": "2_1IgbDjqoQ",
            "title": "Lec-121: Basic PL-SQL Programming With Execution | Part-1",
            "thumbnail": "https://i.ytimg.com/vi/2_1IgbDjqoQ/hqdefault.jpg",
            "duration": "8:05"
          },
          {
            "id": "yFA_ZzMynv0",
            "title": "Lec-122: Basic PL-SQL Programming(While, For Loop) With Execution | Part-2",
            "thumbnail": "https://i.ytimg.com/vi/yFA_ZzMynv0/hqdefault.jpg",
            "duration": "6:12"
          },
          {
            "id": "-uVzU8dX_-M",
            "title": "Lec-123: Single row and Multi row functions in SQL",
            "thumbnail": "https://i.ytimg.com/vi/-uVzU8dX_-M/hqdefault.jpg",
            "duration": "5:44"
          },
          {
            "id": "NgTITZuT77Q",
            "title": "Lec-124: Character functions in SQL with execution | Oracle LIVE",
            "thumbnail": "https://i.ytimg.com/vi/NgTITZuT77Q/hqdefault.jpg",
            "duration": "10:30"
          },
          {
            "id": "QngqhdLd1SE",
            "title": "Lec-125: View in Database | Oracle, SQL Server Views | Types of Views",
            "thumbnail": "https://i.ytimg.com/vi/QngqhdLd1SE/hqdefault.jpg",
            "duration": "13:58"
          },
          {
            "id": "-6sA9nHlZDc",
            "title": "Lec-126: What is RAID? RAID 0, RAID 1, RAID 4, RAID 5, RAID 6, Nested RAID 10 Explained",
            "thumbnail": "https://i.ytimg.com/vi/-6sA9nHlZDc/hqdefault.jpg",
            "duration": "14:35"
          },
          {
            "id": "dCRMG-qDaHM",
            "title": "Lec-127: Various objects in Database | Oracle, SQL Server",
            "thumbnail": "https://i.ytimg.com/vi/dCRMG-qDaHM/hqdefault.jpg",
            "duration": "6:05"
          },
          {
            "id": "PJK3OWg5Ji0",
            "title": "Lec-128: Very Imp. Questions on DBMS basic concepts and Data Modelling | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/PJK3OWg5Ji0/hqdefault.jpg",
            "duration": "10:56"
          },
          {
            "id": "skplnGHCbqY",
            "title": "Lec-129: 4 Imp Questions on Advance DBMS | BIG Data and Data Warehouse | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/skplnGHCbqY/hqdefault.jpg",
            "duration": "10:17"
          },
          {
            "id": "AIaGnc2E5xc",
            "title": "Lec-130: Important Question on Relational Algebra | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/AIaGnc2E5xc/hqdefault.jpg",
            "duration": "8:56"
          },
          {
            "id": "CNdKfDDwqQI",
            "title": "Lec-131: Codd’s 12 Rules of RDBMS with examples",
            "thumbnail": "https://i.ytimg.com/vi/CNdKfDDwqQI/hqdefault.jpg",
            "duration": "13:42"
          },
          {
            "id": "0xg4X79yHW4",
            "title": "Lec-132: Top 15 SQL Interview Questions Answers | Most Important Questions for Job Interview",
            "thumbnail": "https://i.ytimg.com/vi/0xg4X79yHW4/hqdefault.jpg",
            "duration": "15:19"
          },
          {
            "id": "g_x4D2V1MP4",
            "title": "Lec-133: Introduction to Hadoop🐘| What is Hadoop🐘| Hadoop Framework🖥",
            "thumbnail": "https://i.ytimg.com/vi/g_x4D2V1MP4/hqdefault.jpg",
            "duration": "9:28"
          },
          {
            "id": "LOuAOZWJ9RA",
            "title": "Lec-134: Introduction to BIG Data in Hindi | Small Data Vs BIG Data | Real Life Examples",
            "thumbnail": "https://i.ytimg.com/vi/LOuAOZWJ9RA/hqdefault.jpg",
            "duration": "12:45"
          },
          {
            "id": "XI1rk1Uaf7U",
            "title": "Lec-135: Simple vs Complex vs Materialized Views with examples | DBMS",
            "thumbnail": "https://i.ytimg.com/vi/XI1rk1Uaf7U/hqdefault.jpg",
            "duration": "7:57"
          },
          {
            "id": "v-XBdh7Xupc",
            "title": "Lec-136: Procedures in PL-SQL | Local Procedure vs Stored Procedure",
            "thumbnail": "https://i.ytimg.com/vi/v-XBdh7Xupc/hqdefault.jpg",
            "duration": "7:18"
          },
          {
            "id": "ba0gZ2RYLfs",
            "title": "Lec-137: How to Fetch Data from Database using Procedures | PL-SQL Procedure",
            "thumbnail": "https://i.ytimg.com/vi/ba0gZ2RYLfs/hqdefault.jpg",
            "duration": "7:02"
          },
          {
            "id": "2ege5FiH6Go",
            "title": "Lec-138: What is Cursor in PL-SQL with example",
            "thumbnail": "https://i.ytimg.com/vi/2ege5FiH6Go/hqdefault.jpg",
            "duration": "12:15"
          },
          {
            "id": "Et7qpdC7Iag",
            "title": "Lec-139: %TYPE & %ROWTYPE in PL-SQL with Examples",
            "thumbnail": "https://i.ytimg.com/vi/Et7qpdC7Iag/hqdefault.jpg",
            "duration": "8:35"
          },
          {
            "id": "JAkLCSGMRgE",
            "title": "Lec-140: Data Cleaning using SQL Functions with examples",
            "thumbnail": "https://i.ytimg.com/vi/JAkLCSGMRgE/hqdefault.jpg",
            "duration": "7:19"
          }
        ]
      },
      {
        "id": "PL23dd-8zssJA0vFttl7D_SdBL_PRE7zrL",
        "title": "Numerical Techniques/Method",
        "thumbnail": "https://i.ytimg.com/vi/JmPbc3-I_bE/hqdefault.jpg",
        "videoCount": 68,
        "videos": [
          {
            "id": "JmPbc3-I_bE",
            "title": "Numerical Method Engineering Mathematics | Numerical Analysis",
            "thumbnail": "https://i.ytimg.com/vi/JmPbc3-I_bE/hqdefault.jpg",
            "duration": "9:18"
          },
          {
            "id": "XaKpW0d1uuk",
            "title": "Numerical Methods | Numerical Analysis | Numerical Methods Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/XaKpW0d1uuk/hqdefault.jpg",
            "duration": "17:58"
          },
          {
            "id": "rHzPg5co3NU",
            "title": "Error and Approximation Engineering Mathematics | Error Analysis Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/rHzPg5co3NU/hqdefault.jpg",
            "duration": "13:01"
          },
          {
            "id": "vIUpqtbAreg",
            "title": "Types of Error in Numerical Analysis | Error Analysis Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/vIUpqtbAreg/hqdefault.jpg",
            "duration": "15:11"
          },
          {
            "id": "wai-ON5WYNY",
            "title": "Numerical Problem on Error Analysis | Numerical Methods Error Analysis",
            "thumbnail": "https://i.ytimg.com/vi/wai-ON5WYNY/hqdefault.jpg",
            "duration": "23:01"
          },
          {
            "id": "d-LXc8OK3wQ",
            "title": "Roots of Nonlinear Equations Numerical Methods | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/d-LXc8OK3wQ/hqdefault.jpg",
            "duration": "14:03"
          },
          {
            "id": "XZLhl5JpeIc",
            "title": "Bisection Method of Numerical Methods | Numerical Analysis Playlist",
            "thumbnail": "https://i.ytimg.com/vi/XZLhl5JpeIc/hqdefault.jpg",
            "duration": "25:32"
          },
          {
            "id": "jV2PAyx51EM",
            "title": "Bisection Method in Numerical Analysis Example - 2 | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/jV2PAyx51EM/hqdefault.jpg",
            "duration": "24:14"
          },
          {
            "id": "ibDPL29NxX4",
            "title": "Regula Falsi Method of Numerical Methods Engineering Mathematics | False Position Method",
            "thumbnail": "https://i.ytimg.com/vi/ibDPL29NxX4/hqdefault.jpg",
            "duration": "30:39"
          },
          {
            "id": "rm4pUr0G2m8",
            "title": "Newton Raphson Method of Numerical Methods | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/rm4pUr0G2m8/hqdefault.jpg",
            "duration": "23:33"
          },
          {
            "id": "VgNxiRCquyg",
            "title": "Secant Method of Numerical Methods Engineering Mathematics | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/VgNxiRCquyg/hqdefault.jpg",
            "duration": "22:26"
          },
          {
            "id": "JtaYPsoioj0",
            "title": "Fixed Point Method of Numerical Method | Fixed Point Iteration Method | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/JtaYPsoioj0/hqdefault.jpg",
            "duration": "20:49"
          },
          {
            "id": "6pJiQTKnt2A",
            "title": "Solution of System of Linear Equations | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/6pJiQTKnt2A/hqdefault.jpg",
            "duration": "7:05"
          },
          {
            "id": "2PkCapwe7lk",
            "title": "Gauss Elimination Method | Gauss Elimination Method Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/2PkCapwe7lk/hqdefault.jpg",
            "duration": "15:42"
          },
          {
            "id": "mPN966vIsKc",
            "title": "Gauss Jordan Method | Gauss Jordan Method in Engineering Maths",
            "thumbnail": "https://i.ytimg.com/vi/mPN966vIsKc/hqdefault.jpg",
            "duration": "17:10"
          },
          {
            "id": "nt009DXRumI",
            "title": "LU Decomposition Method | Numerical Method Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/nt009DXRumI/hqdefault.jpg",
            "duration": "30:15"
          },
          {
            "id": "AbJf7N35Srg",
            "title": "Matrix Inversion Method | Solution of System of Linear Equations | Numerical Analysis",
            "thumbnail": "https://i.ytimg.com/vi/AbJf7N35Srg/hqdefault.jpg",
            "duration": "19:51"
          },
          {
            "id": "cUlZYnnSats",
            "title": "Jacobi Iteration Method | Jacobi Iteration Method of Numerical Method",
            "thumbnail": "https://i.ytimg.com/vi/cUlZYnnSats/hqdefault.jpg",
            "duration": "16:33"
          },
          {
            "id": "2Qrhy0L6c58",
            "title": "Gauss Seidel Method | Numerical Method Full Course | Gauss Seidel Iteration Method",
            "thumbnail": "https://i.ytimg.com/vi/2Qrhy0L6c58/hqdefault.jpg",
            "duration": "15:36"
          },
          {
            "id": "lxyQZN1Zpk8",
            "title": "Interpolation in Numerical Methods | Operator in Interpolation",
            "thumbnail": "https://i.ytimg.com/vi/lxyQZN1Zpk8/hqdefault.jpg",
            "duration": "12:16"
          },
          {
            "id": "LBD7MzqSQ6k",
            "title": "Operators in Interpolation | Forward Difference Operator | Numerical Method",
            "thumbnail": "https://i.ytimg.com/vi/LBD7MzqSQ6k/hqdefault.jpg",
            "duration": "13:25"
          },
          {
            "id": "xP8vHSBxEJI",
            "title": "Operators in Engineering Mathematics | Numerical Methods Question Paper",
            "thumbnail": "https://i.ytimg.com/vi/xP8vHSBxEJI/hqdefault.jpg",
            "duration": "26:17"
          },
          {
            "id": "dsm7kqiwWvQ",
            "title": "Newton Forward Interpolation Method | Numerical Methods Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/dsm7kqiwWvQ/hqdefault.jpg",
            "duration": "26:50"
          },
          {
            "id": "s8xoDmpOkbY",
            "title": "Newton Backward Interpolation Method | Numerical Methods Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/s8xoDmpOkbY/hqdefault.jpg",
            "duration": "21:35"
          },
          {
            "id": "C-akcZ8D5nE",
            "title": "Derivation of Newton Forward Interpolation | Numerical Methods Full Playlist",
            "thumbnail": "https://i.ytimg.com/vi/C-akcZ8D5nE/hqdefault.jpg",
            "duration": "11:54"
          },
          {
            "id": "Xbwu49kPUh4",
            "title": "Derivation of Newton Backward Interpolation Formula | Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/Xbwu49kPUh4/hqdefault.jpg",
            "duration": "10:07"
          },
          {
            "id": "Ddvkdnv-AVY",
            "title": "Gauss Forward Interpolation Formula | Gauss Central Difference Interpolation Formula",
            "thumbnail": "https://i.ytimg.com/vi/Ddvkdnv-AVY/hqdefault.jpg",
            "duration": "22:34"
          },
          {
            "id": "NPAdZzlhJ9I",
            "title": "Gauss Backward Interpolation Formula | Numerical Methods Complete Playlist",
            "thumbnail": "https://i.ytimg.com/vi/NPAdZzlhJ9I/hqdefault.jpg",
            "duration": "12:50"
          },
          {
            "id": "5dyDUkKOQu4",
            "title": "Stirling Central Difference Interpolation Formula | Numerical Methods Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/5dyDUkKOQu4/hqdefault.jpg",
            "duration": "14:56"
          },
          {
            "id": "oP9XXnLtbMk",
            "title": "Bessel's Central Difference Formula | Bessel's Central Difference Interpolation",
            "thumbnail": "https://i.ytimg.com/vi/oP9XXnLtbMk/hqdefault.jpg",
            "duration": "12:43"
          },
          {
            "id": "3r3VvLrVZWU",
            "title": "Lagrange's Interpolation Formula | Numerical Methods Complete Playlist",
            "thumbnail": "https://i.ytimg.com/vi/3r3VvLrVZWU/hqdefault.jpg",
            "duration": "20:38"
          },
          {
            "id": "s8KnV1qvfxY",
            "title": "Newton Divided Difference Interpolation | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/s8KnV1qvfxY/hqdefault.jpg",
            "duration": "18:34"
          },
          {
            "id": "Rjq9tEejfJA",
            "title": "Newton Divided Difference Method | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/Rjq9tEejfJA/hqdefault.jpg",
            "duration": "18:59"
          },
          {
            "id": "K7MFvGWzHLE",
            "title": "Lagrange's Inverse Interpolation Formula | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/K7MFvGWzHLE/hqdefault.jpg",
            "duration": "8:44"
          },
          {
            "id": "wujDRPyP39Q",
            "title": "Proof of Lagrange Interpolation Formula | Numerical Method Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/wujDRPyP39Q/hqdefault.jpg",
            "duration": "14:37"
          },
          {
            "id": "EVDWs7k4sTg",
            "title": "Derivation of Newton Divided Difference Formula | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/EVDWs7k4sTg/hqdefault.jpg",
            "duration": "13:08"
          },
          {
            "id": "YJVcRA0mn-o",
            "title": "Find the Missing Term in the Following Table | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/YJVcRA0mn-o/hqdefault.jpg",
            "duration": "18:17"
          },
          {
            "id": "_xbm9G9l-rQ",
            "title": "Summary of Numerical Interpolation | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/_xbm9G9l-rQ/hqdefault.jpg",
            "duration": "18:11"
          },
          {
            "id": "cF6c4orFvek",
            "title": "Numerical Integration Engineering Mathematics | Numerical Methods Playlist",
            "thumbnail": "https://i.ytimg.com/vi/cF6c4orFvek/hqdefault.jpg",
            "duration": "18:07"
          },
          {
            "id": "0CMxHaOFYRk",
            "title": "Newton Cotes Method for Numerical Integration | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/0CMxHaOFYRk/hqdefault.jpg",
            "duration": "37:47"
          },
          {
            "id": "3MXPbi_CJyI",
            "title": "Trapezoidal Rule Numerical Method | Numerical Integration Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/3MXPbi_CJyI/hqdefault.jpg",
            "duration": "12:41"
          },
          {
            "id": "cR1vsyxcIWA",
            "title": "Simpson 1/3 rule Numerical Methods | Error in Numerical Integration",
            "thumbnail": "https://i.ytimg.com/vi/cR1vsyxcIWA/hqdefault.jpg",
            "duration": "11:24"
          },
          {
            "id": "t1iERzmIo3s",
            "title": "Simpson 3/8 Rule Numerical Methods | Numerical Integration Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/t1iERzmIo3s/hqdefault.jpg",
            "duration": "13:29"
          },
          {
            "id": "Ik2czERvWF8",
            "title": "Weddle Rule Numerical Method | Numerical Integration Method",
            "thumbnail": "https://i.ytimg.com/vi/Ik2czERvWF8/hqdefault.jpg",
            "duration": "8:08"
          },
          {
            "id": "P36NglK-fNU",
            "title": "Boole's Rule in Numerical Analysis | Numerical Integration Method",
            "thumbnail": "https://i.ytimg.com/vi/P36NglK-fNU/hqdefault.jpg",
            "duration": "15:58"
          },
          {
            "id": "mKI221Jc2QM",
            "title": "Midpoint Rule Numerical Integration | Numerical Integration Midpoint Method",
            "thumbnail": "https://i.ytimg.com/vi/mKI221Jc2QM/hqdefault.jpg",
            "duration": "9:41"
          },
          {
            "id": "52VgLSeM0IE",
            "title": "Composite Trapezoidal and Simpson's Rule | Numerical Integration Engineering Mathematics",
            "thumbnail": "https://i.ytimg.com/vi/52VgLSeM0IE/hqdefault.jpg",
            "duration": "9:09"
          },
          {
            "id": "yHueUDR67UY",
            "title": "Double Integration using Trapezoidal Rule | Double Integration Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/yHueUDR67UY/hqdefault.jpg",
            "duration": "16:50"
          },
          {
            "id": "qiYqfA4EQoE",
            "title": "Double Integration Using Simpson Rule | Numerical Integration",
            "thumbnail": "https://i.ytimg.com/vi/qiYqfA4EQoE/hqdefault.jpg",
            "duration": "18:02"
          },
          {
            "id": "qsBLHim2iLQ",
            "title": "Romberg Integration in Numerical Analysis | Numerical Methods Playlist",
            "thumbnail": "https://i.ytimg.com/vi/qsBLHim2iLQ/hqdefault.jpg",
            "duration": "22:32"
          },
          {
            "id": "FkL5jog51lI",
            "title": "Euler Maclaurin Formula for Numerical Integration | Numerical Methods Playlist",
            "thumbnail": "https://i.ytimg.com/vi/FkL5jog51lI/hqdefault.jpg",
            "duration": "11:22"
          },
          {
            "id": "YQG0rNmRg6o",
            "title": "Gauss Legendre Quadrature Formula | Gauss Legendre Integration Method",
            "thumbnail": "https://i.ytimg.com/vi/YQG0rNmRg6o/hqdefault.jpg",
            "duration": "16:31"
          },
          {
            "id": "o2vPpx8yhjY",
            "title": "Numerical Differentiation in Numerical Analysis | Newton Forward and Backward Differentiation",
            "thumbnail": "https://i.ytimg.com/vi/o2vPpx8yhjY/hqdefault.jpg",
            "duration": "27:13"
          },
          {
            "id": "YcXdNN2ggr0",
            "title": "Numerical Differentiation Stirling Formula | Numerical Differentiation in Numerical Analysis",
            "thumbnail": "https://i.ytimg.com/vi/YcXdNN2ggr0/hqdefault.jpg",
            "duration": "11:40"
          },
          {
            "id": "ORicZWR00W4",
            "title": "Numerical Differentiation Unequal Intervals | Numerical Differentiation Playlist",
            "thumbnail": "https://i.ytimg.com/vi/ORicZWR00W4/hqdefault.jpg",
            "duration": "8:35"
          },
          {
            "id": "GKyqKwtLEyA",
            "title": "Richardson Extrapolation Method in Numerical Methods | Richardson Extrapolation Derivation",
            "thumbnail": "https://i.ytimg.com/vi/GKyqKwtLEyA/hqdefault.jpg",
            "duration": "24:06"
          },
          {
            "id": "T9NHmkJrjL8",
            "title": "Numerical Solution of Ordinary Differential Equations | ODE Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/T9NHmkJrjL8/hqdefault.jpg",
            "duration": "9:59"
          },
          {
            "id": "7T0AZxqAKG4",
            "title": "Taylor Series Method Numerical Analysis | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/7T0AZxqAKG4/hqdefault.jpg",
            "duration": "13:57"
          },
          {
            "id": "7DtnvQeLhZg",
            "title": "Picard Method of Numerical Method | Numerical Analysis Playlist",
            "thumbnail": "https://i.ytimg.com/vi/7DtnvQeLhZg/hqdefault.jpg",
            "duration": "15:29"
          },
          {
            "id": "yLHSOsv5js8",
            "title": "Euler’s Method of Numerical Method | Numerical Analysis Playlist",
            "thumbnail": "https://i.ytimg.com/vi/yLHSOsv5js8/hqdefault.jpg",
            "duration": "11:44"
          },
          {
            "id": "ZTDP-IhtPN4",
            "title": "Modified Euler’s Method Engineering Mathematics | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/ZTDP-IhtPN4/hqdefault.jpg",
            "duration": "16:08"
          },
          {
            "id": "NPXu5sbUteg",
            "title": "Runge Kutta Method 2nd Order | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/NPXu5sbUteg/hqdefault.jpg",
            "duration": "7:48"
          },
          {
            "id": "WgHMAQtY_ow",
            "title": "Runge Kutta Method 4th Order | Numerical Method Playlist",
            "thumbnail": "https://i.ytimg.com/vi/WgHMAQtY_ow/hqdefault.jpg",
            "duration": "17:23"
          },
          {
            "id": "j9fFLP8TBwQ",
            "title": "Milne Predictor Corrector Method | Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/j9fFLP8TBwQ/hqdefault.jpg",
            "duration": "14:26"
          },
          {
            "id": "Y0ugU5q6nm4",
            "title": "Adams Bashforth Predictor Corrector Method | Numerical Methods",
            "thumbnail": "https://i.ytimg.com/vi/Y0ugU5q6nm4/hqdefault.jpg",
            "duration": "9:27"
          },
          {
            "id": "n9n0tQCThbs",
            "title": "Finite Difference Numerical Method | Boundary Value Problems Numerical Method",
            "thumbnail": "https://i.ytimg.com/vi/n9n0tQCThbs/hqdefault.jpg",
            "duration": "13:38"
          },
          {
            "id": "GlUwCylaNRw",
            "title": "Derivation of Eulers Method | Numerical Method Complete Playlist",
            "thumbnail": "https://i.ytimg.com/vi/GlUwCylaNRw/hqdefault.jpg",
            "duration": "12:52"
          },
          {
            "id": "VmNLL6BlpBY",
            "title": "Derivation of Runge Kutta Method Second Order | RK2 Method",
            "thumbnail": "https://i.ytimg.com/vi/VmNLL6BlpBY/hqdefault.jpg",
            "duration": "17:10"
          }
        ]
      },
      {
        "id": "PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
        "title": "Operating System (Gate Smashers)",
        "thumbnail": "https://i.ytimg.com/vi/bkSWJJZNgf8/hqdefault.jpg",
        "videoCount": 92,
        "videos": [
          {
            "id": "bkSWJJZNgf8",
            "title": "Lec-0:Operating System Syllabus Discussion for all College/University & Competitive exams (GATE,NET)",
            "thumbnail": "https://i.ytimg.com/vi/bkSWJJZNgf8/hqdefault.jpg",
            "duration": "13:01"
          },
          {
            "id": "WJ-UaAaumNA",
            "title": "L-1.1: Introduction to Operating System and its Functions with English Subtitles",
            "thumbnail": "https://i.ytimg.com/vi/WJ-UaAaumNA/hqdefault.jpg",
            "duration": "18:59"
          },
          {
            "id": "povNcHSasgs",
            "title": "L-1.2: Batch Operating System | Types of Operating System",
            "thumbnail": "https://i.ytimg.com/vi/povNcHSasgs/hqdefault.jpg",
            "duration": "7:12"
          },
          {
            "id": "3MqyDWDpZoI",
            "title": "L-1.3: Multiprogramming and Multitasking Operating System in Hindi with real life examples",
            "thumbnail": "https://i.ytimg.com/vi/3MqyDWDpZoI/hqdefault.jpg",
            "duration": "6:34"
          },
          {
            "id": "YQZbIT9FcUk",
            "title": "L-1.4: Types of OS(Real Time OS, Distributed, Clustered & Embedded OS)",
            "thumbnail": "https://i.ytimg.com/vi/YQZbIT9FcUk/hqdefault.jpg",
            "duration": "8:15"
          },
          {
            "id": "2dJdHMpCLIg",
            "title": "L-1.5: Process States in Operating System| Schedulers(Long term,Short term,Medium term)",
            "thumbnail": "https://i.ytimg.com/vi/2dJdHMpCLIg/hqdefault.jpg",
            "duration": "20:54"
          },
          {
            "id": "-Mq8Mm_NGxI",
            "title": "L-1.6: Imp Linux Commands(Operating System) | Must Watch for College/University & Competitive exams",
            "thumbnail": "https://i.ytimg.com/vi/-Mq8Mm_NGxI/hqdefault.jpg",
            "duration": "10:58"
          },
          {
            "id": "tWPa-rZiGM8",
            "title": "L-1.7: System Calls in Operating system and its types in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/tWPa-rZiGM8/hqdefault.jpg",
            "duration": "10:07"
          },
          {
            "id": "ixq5cpdEO2Q",
            "title": "L-1.8: Fork System call with Example | Fork() system call questions",
            "thumbnail": "https://i.ytimg.com/vi/ixq5cpdEO2Q/hqdefault.jpg",
            "duration": "10:02"
          },
          {
            "id": "uMMvYLB4cys",
            "title": "L-1.9: Questions on Fork System Call With Explanation | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/uMMvYLB4cys/hqdefault.jpg",
            "duration": "6:39"
          },
          {
            "id": "8duV1LLHHJU",
            "title": "L-1.10: User mode and Kernel mode in operating system in hindi",
            "thumbnail": "https://i.ytimg.com/vi/8duV1LLHHJU/hqdefault.jpg",
            "duration": "6:46"
          },
          {
            "id": "ITc09gOrqZk",
            "title": "L-1.11: Process Vs Threads in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/ITc09gOrqZk/hqdefault.jpg",
            "duration": "11:17"
          },
          {
            "id": "-NONm-Jq34Y",
            "title": "L-1.12: User Level Vs Kernel Level Thread in Operating System | All Imp Points",
            "thumbnail": "https://i.ytimg.com/vi/-NONm-Jq34Y/hqdefault.jpg",
            "duration": "8:29"
          },
          {
            "id": "zFnrUVqtiOY",
            "title": "L-2.1: Process Scheduling Algorithms (Preemption Vs Non-Preemption) | CPU Scheduling in OS",
            "thumbnail": "https://i.ytimg.com/vi/zFnrUVqtiOY/hqdefault.jpg",
            "duration": "10:31"
          },
          {
            "id": "n7Owxwfr6Ko",
            "title": "L-2.2: What is Arrival, Burst, Completion, Turnaround, Waiting and Response time in CPU Scheduling",
            "thumbnail": "https://i.ytimg.com/vi/n7Owxwfr6Ko/hqdefault.jpg",
            "duration": "8:59"
          },
          {
            "id": "MZdVAVMgNpA",
            "title": "L-2.3: First Come First Serve(FCFS) CPU Scheduling Algorithm with Example",
            "thumbnail": "https://i.ytimg.com/vi/MZdVAVMgNpA/hqdefault.jpg",
            "duration": "10:34"
          },
          {
            "id": "VCIVXPoiLpU",
            "title": "L-2.4: Shortest Job First(SJF) Scheduling Algorithm with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/VCIVXPoiLpU/hqdefault.jpg",
            "duration": "9:14"
          },
          {
            "id": "hoN7_VMzw_g",
            "title": "L-2.5: Shortest Remaining Time First (SJF With Preemption) Scheduling Algorithm with Example | OS",
            "thumbnail": "https://i.ytimg.com/vi/hoN7_VMzw_g/hqdefault.jpg",
            "duration": "13:37"
          },
          {
            "id": "kbfCRoNAPbY",
            "title": "L-2.6: Question on Shortest Job First(SJF) with Preemption Scheduling Algorithm",
            "thumbnail": "https://i.ytimg.com/vi/kbfCRoNAPbY/hqdefault.jpg",
            "duration": "7:52"
          },
          {
            "id": "TxjIlNYRZ5M",
            "title": "L-2.7: Round Robin(RR) CPU Scheduling Algorithm with Example",
            "thumbnail": "https://i.ytimg.com/vi/TxjIlNYRZ5M/hqdefault.jpg",
            "duration": "16:23"
          },
          {
            "id": "rsDGfFxSgiY",
            "title": "L-2.8: Pre-emptive Priority Scheduling Algorithm with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/rsDGfFxSgiY/hqdefault.jpg",
            "duration": "10:30"
          },
          {
            "id": "0T5PlFVA9_k",
            "title": "L-2.9: Example of Mix Burst Time(CPU & I/O both) in CPU Scheduling | Tough Question",
            "thumbnail": "https://i.ytimg.com/vi/0T5PlFVA9_k/hqdefault.jpg",
            "duration": "14:19"
          },
          {
            "id": "hBPYP0ZEvS8",
            "title": "L-2.10: Multi Level Queue Scheduling | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/hBPYP0ZEvS8/hqdefault.jpg",
            "duration": "3:41"
          },
          {
            "id": "-94WGbrWveI",
            "title": "L-2.11: Multilevel Feedback Queue Scheduling | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/-94WGbrWveI/hqdefault.jpg",
            "duration": "5:22"
          },
          {
            "id": "3Eaw1SSIqRg",
            "title": "L-3.1: Process Synchronization | Process Types | Race Condition | Operating System-1",
            "thumbnail": "https://i.ytimg.com/vi/3Eaw1SSIqRg/hqdefault.jpg",
            "duration": "17:02"
          },
          {
            "id": "iMD1Z3f9ioI",
            "title": "L-3.2: Producer Consumer Problem | Process Synchronization Problem in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/iMD1Z3f9ioI/hqdefault.jpg",
            "duration": "26:36"
          },
          {
            "id": "16NMm0jvu2w",
            "title": "L-3.3: Printer-Spooler Problem | Process Synchronization Problem in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/16NMm0jvu2w/hqdefault.jpg",
            "duration": "13:15"
          },
          {
            "id": "qMQsd7Iy5jo",
            "title": "L-3.4: Critical Section Problem | Mutual Exclusion, Progress and Bounded Waiting | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/qMQsd7Iy5jo/hqdefault.jpg",
            "duration": "25:36"
          },
          {
            "id": "TrV_dOX_YHw",
            "title": "L-3.5: LOCK Variable in OS | Process Synchronization",
            "thumbnail": "https://i.ytimg.com/vi/TrV_dOX_YHw/hqdefault.jpg",
            "duration": "7:24"
          },
          {
            "id": "9hzoO4hBXFw",
            "title": "L-3.6: Test and Set Instruction in OS | Process Synchronization",
            "thumbnail": "https://i.ytimg.com/vi/9hzoO4hBXFw/hqdefault.jpg",
            "duration": "9:09"
          },
          {
            "id": "kMlJT1BDIMg",
            "title": "L-3.7: Turn Variable | Strict Alteration Method | Process Synchronization",
            "thumbnail": "https://i.ytimg.com/vi/kMlJT1BDIMg/hqdefault.jpg",
            "duration": "8:21"
          },
          {
            "id": "eoGkJWgxurQ",
            "title": "L-3.8: Semaphores | Wait, Signal Operation | Counting Semaphore | Example| Operating system",
            "thumbnail": "https://i.ytimg.com/vi/eoGkJWgxurQ/hqdefault.jpg",
            "duration": "24:42"
          },
          {
            "id": "l5-3mbBV1BQ",
            "title": "L-3.9: What is Binary Semaphore | Easiest Explanation | Operating system",
            "thumbnail": "https://i.ytimg.com/vi/l5-3mbBV1BQ/hqdefault.jpg",
            "duration": "12:23"
          },
          {
            "id": "Tav67viXmpA",
            "title": "L-3.10: Practice Question on Binary Semaphore in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/Tav67viXmpA/hqdefault.jpg",
            "duration": "16:00"
          },
          {
            "id": "hh9g5kKl_aE",
            "title": "L-3.11: Solution of Producer Consumer Problem using Semaphore | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/hh9g5kKl_aE/hqdefault.jpg",
            "duration": "17:30"
          },
          {
            "id": "Zdzp5k3eSYg",
            "title": "L-3.12: Solution of Readers-writers Problem using Binary semaphore",
            "thumbnail": "https://i.ytimg.com/vi/Zdzp5k3eSYg/hqdefault.jpg",
            "duration": "21:11"
          },
          {
            "id": "HHoB2t_B6MI",
            "title": "L-3.13: Dining philosophers Problem and Solution using Semaphore in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/HHoB2t_B6MI/hqdefault.jpg",
            "duration": "35:13"
          },
          {
            "id": "rWFH6PLOIEI",
            "title": "L-4.1: DEADLOCK concept | Example | Necessary condition | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/rWFH6PLOIEI/hqdefault.jpg",
            "duration": "12:21"
          },
          {
            "id": "BW74JYB3QOM",
            "title": "L-4.2: Resource Allocation Graph in Deadlock | Single Instance with example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/BW74JYB3QOM/hqdefault.jpg",
            "duration": "26:18"
          },
          {
            "id": "hJhB2ddOQtg",
            "title": "L-4.3: Multi-Instance Resource Allocation Graph with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/hJhB2ddOQtg/hqdefault.jpg",
            "duration": "21:42"
          },
          {
            "id": "pPM9Ajqmy_4",
            "title": "L-4.4: Deadlock Handling Methods and Deadlock Prevention | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/pPM9Ajqmy_4/hqdefault.jpg",
            "duration": "24:49"
          },
          {
            "id": "7gMLNiEz3nw",
            "title": "L-4.5: Deadlock Avoidance Banker's Algorithm with Example |With English Subtitles",
            "thumbnail": "https://i.ytimg.com/vi/7gMLNiEz3nw/hqdefault.jpg",
            "duration": "24:04"
          },
          {
            "id": "k8BHyy6gBls",
            "title": "L-4.6: GATE 2018 Question on Banker's Algorithm | Deadlock avoidance | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/k8BHyy6gBls/hqdefault.jpg",
            "duration": "16:02"
          },
          {
            "id": "mGBjd2WoODs",
            "title": "L-4.7: Question Explaination on Deadlock | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/mGBjd2WoODs/hqdefault.jpg",
            "duration": "15:46"
          },
          {
            "id": "6uEf_F1S-Jo",
            "title": "L-4.8: GATE 2018 Question Explaination on deadlock | Operating system",
            "thumbnail": "https://i.ytimg.com/vi/6uEf_F1S-Jo/hqdefault.jpg",
            "duration": "22:15"
          },
          {
            "id": "eESIFJz7mJw",
            "title": "L-5.1: Memory Management and Degree of Multiprogramming | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/eESIFJz7mJw/hqdefault.jpg",
            "duration": "23:41"
          },
          {
            "id": "FrTttJLN7Kw",
            "title": "L-5.2: Memory management Techniques | Contiguous and non-Contiguous | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/FrTttJLN7Kw/hqdefault.jpg",
            "duration": "11:46"
          },
          {
            "id": "bK-VhQA512c",
            "title": "L-5.3: Internal Fragmentation | Fixed size Partitioning | Memory management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/bK-VhQA512c/hqdefault.jpg",
            "duration": "18:53"
          },
          {
            "id": "JdPmsrYqRDY",
            "title": "L-5.4: Variable size Partitioning | Memory management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/JdPmsrYqRDY/hqdefault.jpg",
            "duration": "15:11"
          },
          {
            "id": "N3rG_1CEQkQ",
            "title": "L-5.5: First Fit, Next Fit, Best Fit, Worst fit Memory Allocation | Memory Management | OS",
            "thumbnail": "https://i.ytimg.com/vi/N3rG_1CEQkQ/hqdefault.jpg",
            "duration": "16:22"
          },
          {
            "id": "W7wDlABjCQI",
            "title": "L-5.6: GATE Question Solved on First Fit,Best Fit and Worst fit Memory Allocation | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/W7wDlABjCQI/hqdefault.jpg",
            "duration": "14:02"
          },
          {
            "id": "XOFTINaUZt8",
            "title": "L-5.7: GATE 2007 Question Solved on First Fit, Best Fit and Worst fit with timeline | OS",
            "thumbnail": "https://i.ytimg.com/vi/XOFTINaUZt8/hqdefault.jpg",
            "duration": "15:41"
          },
          {
            "id": "I2TbCGNv1xQ",
            "title": "L-5.8: Need of Paging | Memory Management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/I2TbCGNv1xQ/hqdefault.jpg",
            "duration": "14:20"
          },
          {
            "id": "6c-mOFZwP_8",
            "title": "L-5.9: What is Paging | Memory management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/6c-mOFZwP_8/hqdefault.jpg",
            "duration": "25:54"
          },
          {
            "id": "30P73tWmU0s",
            "title": "L-5.10: Question Explanation on Logical address and Physical address space | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/30P73tWmU0s/hqdefault.jpg",
            "duration": "15:25"
          },
          {
            "id": "L80DakYu4uw",
            "title": "L-5.11: Question Explanation on Paging | Memory Management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/L80DakYu4uw/hqdefault.jpg",
            "duration": "13:52"
          },
          {
            "id": "JyPMJnnkNmQ",
            "title": "L-5.12: Page Table Entries | Format of Page Table | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/JyPMJnnkNmQ/hqdefault.jpg",
            "duration": "10:39"
          },
          {
            "id": "PiEq1CoP0ds",
            "title": "L-5.13: 2-Level Paging in Operating System | Multilevel Paging",
            "thumbnail": "https://i.ytimg.com/vi/PiEq1CoP0ds/hqdefault.jpg",
            "duration": "15:45"
          },
          {
            "id": "spApKfUa8BI",
            "title": "L-5.14: Inverted paging | Memory Management | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/spApKfUa8BI/hqdefault.jpg",
            "duration": "10:35"
          },
          {
            "id": "ucNJMcX-duE",
            "title": "L-5.15: Paging Questions in Operating System(OS) | Imp Question for all competitive exams",
            "thumbnail": "https://i.ytimg.com/vi/ucNJMcX-duE/hqdefault.jpg",
            "duration": "7:53"
          },
          {
            "id": "IyWaK8pbN6A",
            "title": "L-5.16: What is Thrashing | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/IyWaK8pbN6A/hqdefault.jpg",
            "duration": "8:34"
          },
          {
            "id": "dz9Tk6KCMlQ",
            "title": "L-5.17: Segmentation Vs Paging | Segmentation Working | Operating system",
            "thumbnail": "https://i.ytimg.com/vi/dz9Tk6KCMlQ/hqdefault.jpg",
            "duration": "16:30"
          },
          {
            "id": "Quj-Goz4VMA",
            "title": "L-5.18: Overlay | Memory Management | Operating system",
            "thumbnail": "https://i.ytimg.com/vi/Quj-Goz4VMA/hqdefault.jpg",
            "duration": "11:12"
          },
          {
            "id": "o2_iCzS9-ZQ",
            "title": "L-5.19: Virtual Memory | Page fault | Significance of virtual memory | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/o2_iCzS9-ZQ/hqdefault.jpg",
            "duration": "20:18"
          },
          {
            "id": "Z2T2vnyZl0o",
            "title": "L-5.20: Translation Lookaside Buffer(TLB) in Operating System in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/Z2T2vnyZl0o/hqdefault.jpg",
            "duration": "12:23"
          },
          {
            "id": "Z4vzWxCcDCY",
            "title": "L-5.21: Numerical on Translation Lookaside Buffer (TLB) | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/Z4vzWxCcDCY/hqdefault.jpg",
            "duration": "4:31"
          },
          {
            "id": "8rcUs5RutX0",
            "title": "L-5.22: Page Replacement Introduction | FIFO Page Replacement algorithm | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/8rcUs5RutX0/hqdefault.jpg",
            "duration": "16:07"
          },
          {
            "id": "pR1uhp--COc",
            "title": "L-5.23: Belady's Anomaly in FIFO page Replacement with example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/pR1uhp--COc/hqdefault.jpg",
            "duration": "12:26"
          },
          {
            "id": "q2BpMvPhhrY",
            "title": "L-5.24: Optimal Page Replacement algorithm | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/q2BpMvPhhrY/hqdefault.jpg",
            "duration": "13:07"
          },
          {
            "id": "dYIoWkCvd6A",
            "title": "L-5.25: Least Recently Used Page Replacement Algorithm | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/dYIoWkCvd6A/hqdefault.jpg",
            "duration": "7:57"
          },
          {
            "id": "H3BU_Do_l-Q",
            "title": "L-5.26: Most recently used page replacement algorithm | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/H3BU_Do_l-Q/hqdefault.jpg",
            "duration": "6:42"
          },
          {
            "id": "sveZw_GG_cs",
            "title": "L-6.1: Hard Disk Architecture in Operating System in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/sveZw_GG_cs/hqdefault.jpg",
            "duration": "11:35"
          },
          {
            "id": "udZi6uiR8bM",
            "title": "L-6.2: Disk Access Time with Example | Seek Time, Rotational Time and Transfer Time",
            "thumbnail": "https://i.ytimg.com/vi/udZi6uiR8bM/hqdefault.jpg",
            "duration": "15:13"
          },
          {
            "id": "9uoa_p8q47Y",
            "title": "L-6.3: Disk Scheduling Algorithm | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/9uoa_p8q47Y/hqdefault.jpg",
            "duration": "6:08"
          },
          {
            "id": "yP89YlEGCqA",
            "title": "L-6.4: FCFS in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/yP89YlEGCqA/hqdefault.jpg",
            "duration": "8:44"
          },
          {
            "id": "P_dA8VGJjA8",
            "title": "L-6.5: SSTF in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/P_dA8VGJjA8/hqdefault.jpg",
            "duration": "8:30"
          },
          {
            "id": "xouo556RGiE",
            "title": "L-6.6: SCAN Algorithm in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/xouo556RGiE/hqdefault.jpg",
            "duration": "7:54"
          },
          {
            "id": "Q2qcqX_hvR0",
            "title": "L-6.7: LOOK Algorithm in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/Q2qcqX_hvR0/hqdefault.jpg",
            "duration": "4:28"
          },
          {
            "id": "vLqZ6ZMBkX8",
            "title": "L-6.8: C-SCAN Algorithm in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/vLqZ6ZMBkX8/hqdefault.jpg",
            "duration": "5:22"
          },
          {
            "id": "gwCgG5ORXW8",
            "title": "L-6.9: C-LOOK Algorithm in Disk scheduling with Example | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/gwCgG5ORXW8/hqdefault.jpg",
            "duration": "4:59"
          },
          {
            "id": "AF3FoARvtcc",
            "title": "L-6.10: Important Questions on Operating System | Must Watch | NTA NET June 2021",
            "thumbnail": "https://i.ytimg.com/vi/AF3FoARvtcc/hqdefault.jpg",
            "duration": "9:41"
          },
          {
            "id": "0LtuQhNFFe0",
            "title": "L-7.1: File System in Operating System | Windows, Linux, Unix, Android etc.",
            "thumbnail": "https://i.ytimg.com/vi/0LtuQhNFFe0/hqdefault.jpg",
            "duration": "9:55"
          },
          {
            "id": "q1wGGZbOr4s",
            "title": "L-7.2: File Attributes & Operations in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/q1wGGZbOr4s/hqdefault.jpg",
            "duration": "11:14"
          },
          {
            "id": "J6wVO4pvUCw",
            "title": "L-7.3: Allocation Methods in operating system in hindi | Contiguous vs NonContiguous",
            "thumbnail": "https://i.ytimg.com/vi/J6wVO4pvUCw/hqdefault.jpg",
            "duration": "5:59"
          },
          {
            "id": "XHx-ms5Ldi4",
            "title": "L-7.4: Contiguous Allocation in Operating system | Advantages & Disadvantages",
            "thumbnail": "https://i.ytimg.com/vi/XHx-ms5Ldi4/hqdefault.jpg",
            "duration": "12:37"
          },
          {
            "id": "irGdM3iIS54",
            "title": "L-7.5: Linked List allocation in file allocation with example | Operating system",
            "thumbnail": "https://i.ytimg.com/vi/irGdM3iIS54/hqdefault.jpg",
            "duration": "10:55"
          },
          {
            "id": "S6lLRz7SQUw",
            "title": "L-7.6: Indexed File Allocation in Operating System",
            "thumbnail": "https://i.ytimg.com/vi/S6lLRz7SQUw/hqdefault.jpg",
            "duration": "10:43"
          },
          {
            "id": "BJ13GsC0_os",
            "title": "L-7.7: Unix Inode Structure with Numerical Example | OS",
            "thumbnail": "https://i.ytimg.com/vi/BJ13GsC0_os/hqdefault.jpg",
            "duration": "10:26"
          },
          {
            "id": "DKb7KhfoZmU",
            "title": "Lec-8: Protection & Security in Operating system | Full OS playlist",
            "thumbnail": "https://i.ytimg.com/vi/DKb7KhfoZmU/hqdefault.jpg",
            "duration": "20:54"
          },
          {
            "id": "10tZ7JBiN0w",
            "title": "TLBs Toughest Question asked in GATE exam | Operating System",
            "thumbnail": "https://i.ytimg.com/vi/10tZ7JBiN0w/hqdefault.jpg",
            "duration": "9:53"
          },
          {
            "id": "K1GFwYzCQlw",
            "title": "Top 15 OS Interview Questions | Operating System Interview | Placement Strategy",
            "thumbnail": "https://i.ytimg.com/vi/K1GFwYzCQlw/hqdefault.jpg",
            "duration": "15:37"
          },
          {
            "id": "j7VU5A8ajSA",
            "title": "Linker & Loader with example",
            "thumbnail": "https://i.ytimg.com/vi/j7VU5A8ajSA/hqdefault.jpg",
            "duration": "9:54"
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-security",
    "name": "Cyber Security",
    "icon": "https://yt3.googleusercontent.com/G6eWJ1KObX6sOrWwa2ukoeeYCCUjXkKy-qB32riVaPKNVjK0ySf2ac4BDRJgNytt33qa22tKYw=s900-c-k-c0x00ffffff-no-rj",
    "subscribers": "487K subscribers",
    "description": "Cyber Security, Linux, Networking & Ethical Hacking courses from WsCube Cyber Security.",
    "youtubeChannelHandle": "@wscubecybersecurity",
    "playlists": [
      {
        "id": "PLwO5-rumi8A6rDcgBoQAG9xogY5QXRl6c",
        "title": "Linux Tutorial 2025 | From Beginner to Pro Step by Step",
        "thumbnail": "https://i.ytimg.com/vi/iFIOckkk82k/hqdefault.jpg",
        "videoCount": 19,
        "videos": [
          {
            "id": "iFIOckkk82k",
            "title": "What is Linux? Kernel, OS & Terminal for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/iFIOckkk82k/hqdefault.jpg",
            "duration": "15:24"
          },
          {
            "id": "VRq_foakuYA",
            "title": "What is Linux File System? | Complete Beginner’s Guide",
            "thumbnail": "https://i.ytimg.com/vi/VRq_foakuYA/hqdefault.jpg",
            "duration": "13:41"
          },
          {
            "id": "MtmJsddQA04",
            "title": "How to Navigate the Filesystem Easily | Linux Basics",
            "thumbnail": "https://i.ytimg.com/vi/MtmJsddQA04/hqdefault.jpg",
            "duration": "13:05"
          },
          {
            "id": "fGkGTY6sZNw",
            "title": "What are the BEST Linux Commands for Reading Files?",
            "thumbnail": "https://i.ytimg.com/vi/fGkGTY6sZNw/hqdefault.jpg",
            "duration": "9:18"
          },
          {
            "id": "kj3kqNu4jks",
            "title": "How to Copy, Move & Delete Files & Folders in Linux?",
            "thumbnail": "https://i.ytimg.com/vi/kj3kqNu4jks/hqdefault.jpg",
            "duration": "10:18"
          },
          {
            "id": "TCRWr1UXJ8I",
            "title": "Why Use find, locate, which & whereis in Linux? | Complete Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/TCRWr1UXJ8I/hqdefault.jpg",
            "duration": "12:00"
          },
          {
            "id": "OGTmYrnN-VU",
            "title": "Why Are File Permissions Important In Linux? | Explained Simply",
            "thumbnail": "https://i.ytimg.com/vi/OGTmYrnN-VU/hqdefault.jpg",
            "duration": "14:45"
          },
          {
            "id": "2OCaHu4faSo",
            "title": "Complete Guide to User Management in Linux | Beginner Friendly",
            "thumbnail": "https://i.ytimg.com/vi/2OCaHu4faSo/hqdefault.jpg",
            "duration": "9:12"
          },
          {
            "id": "B5P0rnUuw5Q",
            "title": "How to Manage Groups in Linux? | Beginner’s Guide",
            "thumbnail": "https://i.ytimg.com/vi/B5P0rnUuw5Q/hqdefault.jpg",
            "duration": "10:46"
          },
          {
            "id": "rW3juT0rdgg",
            "title": "How Do You Switch Users & Check Identity in Linux? | su, whoami, id",
            "thumbnail": "https://i.ytimg.com/vi/rW3juT0rdgg/hqdefault.jpg",
            "duration": "6:00"
          },
          {
            "id": "jHKqmnQhUmE",
            "title": "How to Manage Processes in Linux? | ps, top & htop Commands",
            "thumbnail": "https://i.ytimg.com/vi/jHKqmnQhUmE/hqdefault.jpg",
            "duration": "12:21"
          },
          {
            "id": "kiB2dG47FD0",
            "title": "Linux Performance Monitoring Commands for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/kiB2dG47FD0/hqdefault.jpg",
            "duration": "8:31"
          },
          {
            "id": "1HqgmuHZqkM",
            "title": "Check System Resources in Linux | df, du, ulimit Explained",
            "thumbnail": "https://i.ytimg.com/vi/1HqgmuHZqkM/hqdefault.jpg",
            "duration": "12:04"
          },
          {
            "id": "ZWUI_h6ZiIs",
            "title": "Disk Management in Linux | fdisk, lsblk, mount, umount Explained",
            "thumbnail": "https://i.ytimg.com/vi/ZWUI_h6ZiIs/hqdefault.jpg",
            "duration": "8:39"
          },
          {
            "id": "WMTtD5I9Nig",
            "title": "30 Linux Commands That Will BLOW Your Mind (2025)",
            "thumbnail": "https://i.ytimg.com/vi/WMTtD5I9Nig/hqdefault.jpg",
            "duration": "46:49"
          },
          {
            "id": "LQuKseiZz1E",
            "title": "Linux Filesystem Tools Explained | fsck, tune2fs, mkfs",
            "thumbnail": "https://i.ytimg.com/vi/LQuKseiZz1E/hqdefault.jpg",
            "duration": "9:50"
          },
          {
            "id": "Z_9bSn8BD_w",
            "title": "How to Compress & Extract Files in Linux | Beginner’s Guide",
            "thumbnail": "https://i.ytimg.com/vi/Z_9bSn8BD_w/hqdefault.jpg",
            "duration": "8:01"
          },
          {
            "id": "M-_n37dPDEc",
            "title": "Practical Guide to Backup & Imaging with rsync and dd",
            "thumbnail": "https://i.ytimg.com/vi/M-_n37dPDEc/hqdefault.jpg",
            "duration": "9:05"
          },
          {
            "id": "x3RFJp585Ak",
            "title": "Master Network Interfaces: ifconfig, ip, ethtool (Linux Basics)",
            "thumbnail": "https://i.ytimg.com/vi/x3RFJp585Ak/hqdefault.jpg",
            "duration": "9:32"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A6LVfY0e7WpH3KCkEMJiJQd",
        "title": "Master Shell Programming | Tutorial for Beginners - WsCube Tech",
        "thumbnail": "https://i.ytimg.com/vi/HDOvFdQG0FE/hqdefault.jpg",
        "videoCount": 18,
        "videos": [
          {
            "id": "HDOvFdQG0FE",
            "title": "Intro to Shell Programming | Easy Tutorial for Absolute Beginners",
            "thumbnail": "https://i.ytimg.com/vi/HDOvFdQG0FE/hqdefault.jpg",
            "duration": "11:30"
          },
          {
            "id": "ZvPnnJ4OLeM",
            "title": "Linux Files and Permissions Made Easy | Step-by-Step Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/ZvPnnJ4OLeM/hqdefault.jpg",
            "duration": "16:23"
          },
          {
            "id": "cnOca00rjnU",
            "title": "How to Write Basic Shell Programs | Step-by-Step Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/cnOca00rjnU/hqdefault.jpg",
            "duration": "11:09"
          },
          {
            "id": "dZ2SmzNtNx0",
            "title": "How To Use Variables In Shell Scripting | Step-by-Step Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/dZ2SmzNtNx0/hqdefault.jpg",
            "duration": "13:52"
          },
          {
            "id": "Q2yaLVDvBJU",
            "title": "Practice Shell Scripting | System Defined Variables Made Easy",
            "thumbnail": "https://i.ytimg.com/vi/Q2yaLVDvBJU/hqdefault.jpg",
            "duration": "7:35"
          },
          {
            "id": "6ia_VxXo6mM",
            "title": "Hands-On With Special Variables In Linux Shell (2025)",
            "thumbnail": "https://i.ytimg.com/vi/6ia_VxXo6mM/hqdefault.jpg",
            "duration": "13:40"
          },
          {
            "id": "iw75qcmKVSQ",
            "title": "Bash Scripting Tutorial | Arithmetic Operators Made Simple",
            "thumbnail": "https://i.ytimg.com/vi/iw75qcmKVSQ/hqdefault.jpg",
            "duration": "6:09"
          },
          {
            "id": "lbt8G4zs82U",
            "title": "Learn Relational Operators in Bash | Step-by-Step Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/lbt8G4zs82U/hqdefault.jpg",
            "duration": "6:55"
          },
          {
            "id": "_49vKzTQdI0",
            "title": "What Are Boolean Operators In Bash & How to Use Them?",
            "thumbnail": "https://i.ytimg.com/vi/_49vKzTQdI0/hqdefault.jpg",
            "duration": "10:34"
          },
          {
            "id": "zEJejIAyL_g",
            "title": "Mastering File Test Operators in Bash Shell Scripting Made Easy",
            "thumbnail": "https://i.ytimg.com/vi/zEJejIAyL_g/hqdefault.jpg",
            "duration": "9:06"
          },
          {
            "id": "RuKJzQ7mvnY",
            "title": "Looping in Bash | Practical Examples of FOR, WHILE & UNTIL",
            "thumbnail": "https://i.ytimg.com/vi/RuKJzQ7mvnY/hqdefault.jpg",
            "duration": "13:33"
          },
          {
            "id": "zasjmuUNtow",
            "title": "While Loop in Linux Shell | Easy Tutorial for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/zasjmuUNtow/hqdefault.jpg",
            "duration": "9:48"
          },
          {
            "id": "urHc_h-6oog",
            "title": "Learn For Loop in Bash | Practical Hands-On Examples",
            "thumbnail": "https://i.ytimg.com/vi/urHc_h-6oog/hqdefault.jpg",
            "duration": "7:44"
          },
          {
            "id": "araftHAQNkE",
            "title": "Learn Until Loop in Bash | Practical Hands-On Examples",
            "thumbnail": "https://i.ytimg.com/vi/araftHAQNkE/hqdefault.jpg",
            "duration": "6:33"
          },
          {
            "id": "aiq3T-X--qQ",
            "title": "How to Change Private IP Using Shell | Linux Bash Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/aiq3T-X--qQ/hqdefault.jpg",
            "duration": "10:28"
          },
          {
            "id": "Ovs30L_rm3Y",
            "title": "MAC Changer Made Simple | Learn Shell Scripting",
            "thumbnail": "https://i.ytimg.com/vi/Ovs30L_rm3Y/hqdefault.jpg",
            "duration": "15:22"
          },
          {
            "id": "trslhIcsh9g",
            "title": "How to Write a Monitor Mode Script | Shell Scripting Basics",
            "thumbnail": "https://i.ytimg.com/vi/trslhIcsh9g/hqdefault.jpg",
            "duration": "12:09"
          },
          {
            "id": "TQ90_ek0Aq4",
            "title": "Learn Shell Scripting for Hackers in One Hour | Complete Guide 2025 -26",
            "thumbnail": "https://i.ytimg.com/vi/TQ90_ek0Aq4/hqdefault.jpg",
            "duration": "1:08:39"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A59hsVWqgaPVVnERGt_0GNm",
        "title": "Firewall and Network Hacking Tutorial for Beginners",
        "thumbnail": "https://i.ytimg.com/vi/u8eVTOI_VkA/hqdefault.jpg",
        "videoCount": 23,
        "videos": [
          {
            "id": "u8eVTOI_VkA",
            "title": "Mastering Network Scanning: A Complete Walkthrough! 📊",
            "thumbnail": "https://i.ytimg.com/vi/u8eVTOI_VkA/hqdefault.jpg",
            "duration": "14:17"
          },
          {
            "id": "j2Ec6NGDBGc",
            "title": "How to Control Any Device with TCP Scan? | Explained & Working Process",
            "thumbnail": "https://i.ytimg.com/vi/j2Ec6NGDBGc/hqdefault.jpg",
            "duration": "24:05"
          },
          {
            "id": "2Smr4nhyoqk",
            "title": "Exactly how hackers bypass firewalls using SYN scan (in 9 minutes)",
            "thumbnail": "https://i.ytimg.com/vi/2Smr4nhyoqk/hqdefault.jpg",
            "duration": "9:44"
          },
          {
            "id": "FIqnFZ17Z_I",
            "title": "Exactly What to Do in Network Scanning?",
            "thumbnail": "https://i.ytimg.com/vi/FIqnFZ17Z_I/hqdefault.jpg",
            "duration": "8:15"
          },
          {
            "id": "YtqXyQQXgLg",
            "title": "How to Perform Network Scanning Practically? (In 9 Minutes)",
            "thumbnail": "https://i.ytimg.com/vi/YtqXyQQXgLg/hqdefault.jpg",
            "duration": "9:02"
          },
          {
            "id": "Edlvdr4cjzw",
            "title": "How Hackers Find and Exploit System Vulnerabilities? (Educational Guide)",
            "thumbnail": "https://i.ytimg.com/vi/Edlvdr4cjzw/hqdefault.jpg",
            "duration": "14:53"
          },
          {
            "id": "qAVRixf7EsE",
            "title": "Hack Any System with Advanced Scanning! (Ethical Hacking Guide)",
            "thumbnail": "https://i.ytimg.com/vi/qAVRixf7EsE/hqdefault.jpg",
            "duration": "14:28"
          },
          {
            "id": "3yeTAlvZHRA",
            "title": "Networking Basics: Checking Host Status & Buffer Size Explained",
            "thumbnail": "https://i.ytimg.com/vi/3yeTAlvZHRA/hqdefault.jpg",
            "duration": "15:30"
          },
          {
            "id": "GaQH86pv8xw",
            "title": "Bypass Firewall with Nmap (No Ping Scan) in 5 Minutes!",
            "thumbnail": "https://i.ytimg.com/vi/GaQH86pv8xw/hqdefault.jpg",
            "duration": "4:51"
          },
          {
            "id": "dP5QoG5CnO0",
            "title": "How to Use Nmap Without Scanning Ports (Host Discovery Only)",
            "thumbnail": "https://i.ytimg.com/vi/dP5QoG5CnO0/hqdefault.jpg",
            "duration": "6:03"
          },
          {
            "id": "m3MpWWFFhyk",
            "title": "How to Perform Xmas Scans Using Nmap -sX (Step-by-Step Guide)",
            "thumbnail": "https://i.ytimg.com/vi/m3MpWWFFhyk/hqdefault.jpg",
            "duration": "3:39"
          },
          {
            "id": "0m7QLF-NKKc",
            "title": "How to Perform an Aggressive Scan with Nmap (-A Explained)",
            "thumbnail": "https://i.ytimg.com/vi/0m7QLF-NKKc/hqdefault.jpg",
            "duration": "5:04"
          },
          {
            "id": "LXjEB6usctE",
            "title": "Randomize Host Scanning Like a Pro | Nmap Techniques Explained",
            "thumbnail": "https://i.ytimg.com/vi/LXjEB6usctE/hqdefault.jpg",
            "duration": "7:41"
          },
          {
            "id": "P04VtfcTnYg",
            "title": "How to Use Nmap -D to Hide Your IP (Decoy Scan Explained!)",
            "thumbnail": "https://i.ytimg.com/vi/P04VtfcTnYg/hqdefault.jpg",
            "duration": "7:56"
          },
          {
            "id": "lkVUtJrtaBA",
            "title": "Spoof Your Way Past Network Security with Nmap Option S!",
            "thumbnail": "https://i.ytimg.com/vi/lkVUtJrtaBA/hqdefault.jpg",
            "duration": "6:46"
          },
          {
            "id": "4mrqe-4hqzM",
            "title": "SPOOF Your MAC Address in SECONDS with This Easy Trick?",
            "thumbnail": "https://i.ytimg.com/vi/4mrqe-4hqzM/hqdefault.jpg",
            "duration": "5:10"
          },
          {
            "id": "lN_kjyxmzMY",
            "title": "How to Use --source-port in Nmap to Bypass Firewalls!",
            "thumbnail": "https://i.ytimg.com/vi/lN_kjyxmzMY/hqdefault.jpg",
            "duration": "5:14"
          },
          {
            "id": "SXBaVPkh96Q",
            "title": "Nmap Fast Scan (-F) Tutorial | Scan 100 Ports in Seconds!",
            "thumbnail": "https://i.ytimg.com/vi/SXBaVPkh96Q/hqdefault.jpg",
            "duration": "6:19"
          },
          {
            "id": "0imZIBre51Q",
            "title": "How Hackers Use Nmap Null Scan to Stay Invisible?",
            "thumbnail": "https://i.ytimg.com/vi/0imZIBre51Q/hqdefault.jpg",
            "duration": "5:26"
          },
          {
            "id": "qf9TzzPjSZ4",
            "title": "Modify Packet Size in Nmap for Stealthy Scans 🎯 | --data-length, -f, --mtu Explained",
            "thumbnail": "https://i.ytimg.com/vi/qf9TzzPjSZ4/hqdefault.jpg",
            "duration": "9:49"
          },
          {
            "id": "oaZFIPu-1NE",
            "title": "DoS, DDoS & DRDoS Explained in Simple Terms! (Cyber Attack Basics)",
            "thumbnail": "https://i.ytimg.com/vi/oaZFIPu-1NE/hqdefault.jpg",
            "duration": "7:00"
          },
          {
            "id": "3HV9x5olPDM",
            "title": "EXACTLY How WIFI Works?",
            "thumbnail": "https://i.ytimg.com/vi/3HV9x5olPDM/hqdefault.jpg",
            "duration": "4:43"
          },
          {
            "id": "AIpZhKP2-SQ",
            "title": "Advanced Network Security—Complete FREE Course in Just 2 Hours (2025)",
            "thumbnail": "https://i.ytimg.com/vi/AIpZhKP2-SQ/hqdefault.jpg",
            "duration": "2:45:44"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A4oXd7wK1ZUubPAN_thHZQb",
        "title": "Master Advanced Web Technologies with WsCube Cybersecurity",
        "thumbnail": "https://i.ytimg.com/vi/Qyczl083umY/hqdefault.jpg",
        "videoCount": 12,
        "videos": [
          {
            "id": "Qyczl083umY",
            "title": "All About HTTP | How Browsers Connect To Servers?",
            "thumbnail": "https://i.ytimg.com/vi/Qyczl083umY/hqdefault.jpg",
            "duration": "38:06"
          },
          {
            "id": "ySuHRML7fr8",
            "title": "What are HTTP Headers? | Hidden Details Every Hacker Should Know!",
            "thumbnail": "https://i.ytimg.com/vi/ySuHRML7fr8/hqdefault.jpg",
            "duration": "15:10"
          },
          {
            "id": "crn9DxiSVHA",
            "title": "What Are HTTP Request Headers? | How They REALLY Work!",
            "thumbnail": "https://i.ytimg.com/vi/crn9DxiSVHA/hqdefault.jpg",
            "duration": "25:27"
          },
          {
            "id": "VTFDJtc44UI",
            "title": "What Are HTTP Response Headers? | Hidden Secrets Revealed!",
            "thumbnail": "https://i.ytimg.com/vi/VTFDJtc44UI/hqdefault.jpg",
            "duration": "15:52"
          },
          {
            "id": "wFhoKuKacbA",
            "title": "What Are HTTP Codes & How Do They Work? | Full Breakdown",
            "thumbnail": "https://i.ytimg.com/vi/wFhoKuKacbA/hqdefault.jpg",
            "duration": "22:42"
          },
          {
            "id": "bcW7jeCfl34",
            "title": "HTTP Cookies | Everything You Need To Know (2025)",
            "thumbnail": "https://i.ytimg.com/vi/bcW7jeCfl34/hqdefault.jpg",
            "duration": "14:23"
          },
          {
            "id": "GyCivcl-pyQ",
            "title": "HTTP vs HTTPS | Which One Is Safe & Why It Matters",
            "thumbnail": "https://i.ytimg.com/vi/GyCivcl-pyQ/hqdefault.jpg",
            "duration": "11:53"
          },
          {
            "id": "mDiQXttWDfk",
            "title": "Master Domains & Sub-Domains with Practical | How They Work & Why They Matter",
            "thumbnail": "https://i.ytimg.com/vi/mDiQXttWDfk/hqdefault.jpg",
            "duration": "10:45"
          },
          {
            "id": "wP1_RV8oJ74",
            "title": "How is Website Structure Important for Hackers? (Files & Directories)",
            "thumbnail": "https://i.ytimg.com/vi/wP1_RV8oJ74/hqdefault.jpg",
            "duration": "18:19"
          },
          {
            "id": "vfLVja-33hA",
            "title": "Files & Folders Hackers Look For in a Website?",
            "thumbnail": "https://i.ytimg.com/vi/vfLVja-33hA/hqdefault.jpg",
            "duration": "16:52"
          },
          {
            "id": "6hopu8v-k5c",
            "title": "EXPOSED Website Vulnerability You Should Know About!",
            "thumbnail": "https://i.ytimg.com/vi/6hopu8v-k5c/hqdefault.jpg",
            "duration": "17:26"
          },
          {
            "id": "DZpLb82G1PA",
            "title": "Master Web Development For Hacking | JavaScript, HTML, CSS And More!",
            "thumbnail": "https://i.ytimg.com/vi/DZpLb82G1PA/hqdefault.jpg",
            "duration": "22:21"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A5zkhkwXzh97F-n06cSHA2S",
        "title": "Learn Shell Scripting With AI (Mini Course) - WsCube Tech",
        "thumbnail": "https://i.ytimg.com/vi/lB40pSXz1dU/hqdefault.jpg",
        "videoCount": 15,
        "videos": [
          {
            "id": "lB40pSXz1dU",
            "title": "How to Use AI For Shell Scripting? (Everything You Need to Know)",
            "thumbnail": "https://i.ytimg.com/vi/lB40pSXz1dU/hqdefault.jpg",
            "duration": "4:55"
          },
          {
            "id": "c9-s8iec5P8",
            "title": "This AI Terminal Does All the Ethical Hacking for You! (Beginners Guide)",
            "thumbnail": "https://i.ytimg.com/vi/c9-s8iec5P8/hqdefault.jpg",
            "duration": "10:59"
          },
          {
            "id": "Hecquwr5E44",
            "title": "Copy This Perfect AI Prompt Formula for All Your Hacking Tasks!",
            "thumbnail": "https://i.ytimg.com/vi/Hecquwr5E44/hqdefault.jpg",
            "duration": "11:06"
          },
          {
            "id": "KcJqTpwMAso",
            "title": "How to Easily Gather Information Using AI? (Educational Guide) - Shell Scripting",
            "thumbnail": "https://i.ytimg.com/vi/KcJqTpwMAso/hqdefault.jpg",
            "duration": "11:13"
          },
          {
            "id": "lkUuStgkiyU",
            "title": "Automate Network Scanning in Minutes: Complete Step-by-Step Guide",
            "thumbnail": "https://i.ytimg.com/vi/lkUuStgkiyU/hqdefault.jpg",
            "duration": "10:03"
          },
          {
            "id": "HRLWyfvlBAQ",
            "title": "Manual Scanning is Outdated! Do This to Automate Shell Scripts",
            "thumbnail": "https://i.ytimg.com/vi/HRLWyfvlBAQ/hqdefault.jpg",
            "duration": "15:13"
          },
          {
            "id": "X3UW4TSTpFk",
            "title": "How to Create a Script to Check for Rootkit Malware on Your PC!",
            "thumbnail": "https://i.ytimg.com/vi/X3UW4TSTpFk/hqdefault.jpg",
            "duration": "10:14"
          },
          {
            "id": "2_9vFzbjavg",
            "title": "How to Monitor System Performance Using Shell Scripts (with AI)",
            "thumbnail": "https://i.ytimg.com/vi/2_9vFzbjavg/hqdefault.jpg",
            "duration": "9:16"
          },
          {
            "id": "YYzWHqEVO8g",
            "title": "How to Manage Temporary Files Using Shell Scripts (with AI)",
            "thumbnail": "https://i.ytimg.com/vi/YYzWHqEVO8g/hqdefault.jpg",
            "duration": "12:32"
          },
          {
            "id": "gczKD3jts6Q",
            "title": "Generate Strong Random Passwords Using Easy Scripts! (With AI)",
            "thumbnail": "https://i.ytimg.com/vi/gczKD3jts6Q/hqdefault.jpg",
            "duration": "11:43"
          },
          {
            "id": "5ldIBdtBmEU",
            "title": "Top 08 Best Practices for Secure Shell Scripting (Must Know!)",
            "thumbnail": "https://i.ytimg.com/vi/5ldIBdtBmEU/hqdefault.jpg",
            "duration": "6:51"
          },
          {
            "id": "EDm4kCINqpA",
            "title": "How Bash is Used in Cybersecurity | Real-Life Applications",
            "thumbnail": "https://i.ytimg.com/vi/EDm4kCINqpA/hqdefault.jpg",
            "duration": "9:33"
          },
          {
            "id": "OHIT_DiutK4",
            "title": "How AI Is Shaping the Future of Cybersecurity Automation?",
            "thumbnail": "https://i.ytimg.com/vi/OHIT_DiutK4/hqdefault.jpg",
            "duration": "7:14"
          },
          {
            "id": "p5jgQq6oL4k",
            "title": "Top (FREE) Resources to Learn Bash & Cybersecurity",
            "thumbnail": "https://i.ytimg.com/vi/p5jgQq6oL4k/hqdefault.jpg",
            "duration": "8:07"
          },
          {
            "id": "nGeermzB8K0",
            "title": "Shell Scripting with AI Full Course for Beginners (Crash Course)",
            "thumbnail": "https://i.ytimg.com/vi/nGeermzB8K0/hqdefault.jpg",
            "duration": "2:16:43"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A5U9apglqhkw_Tq-sNTWVtu",
        "title": "OSINT with AI Tutorial for Beginners",
        "thumbnail": "https://i.ytimg.com/vi/R8rx9m3GyAc/hqdefault.jpg",
        "videoCount": 7,
        "videos": [
          {
            "id": "R8rx9m3GyAc",
            "title": "What is OSINT? 4-Minute Beginner’s Guide",
            "thumbnail": "https://i.ytimg.com/vi/R8rx9m3GyAc/hqdefault.jpg",
            "duration": "4:47"
          },
          {
            "id": "FJNikS_UGTI",
            "title": "The Dark Side of OSINT: Ethical Risks & How to Avoid Them",
            "thumbnail": "https://i.ytimg.com/vi/FJNikS_UGTI/hqdefault.jpg",
            "duration": "6:41"
          },
          {
            "id": "UL_qVtKk7Mg",
            "title": "How AI is Revolutionizing OSINT: Smarter, Faster, and More Effective!",
            "thumbnail": "https://i.ytimg.com/vi/UL_qVtKk7Mg/hqdefault.jpg",
            "duration": "5:13"
          },
          {
            "id": "bKdbng2Kw7k",
            "title": "How to Do OSINT with AI in Minutes (Practical Guide)",
            "thumbnail": "https://i.ytimg.com/vi/bKdbng2Kw7k/hqdefault.jpg",
            "duration": "6:59"
          },
          {
            "id": "90VilwhNw0o",
            "title": "2025 OSINT with AI Trends: Are You Ready for the Big Shift?",
            "thumbnail": "https://i.ytimg.com/vi/90VilwhNw0o/hqdefault.jpg",
            "duration": "5:50"
          },
          {
            "id": "k3b7EGqYV6U",
            "title": "Master the Perfect ChatGPT Prompt Formula for OSINT (in Just 5 Minutes)!",
            "thumbnail": "https://i.ytimg.com/vi/k3b7EGqYV6U/hqdefault.jpg",
            "duration": "5:23"
          },
          {
            "id": "6o9hA1WcGyo",
            "title": "How to Find Hidden Information Using AI (Secret OSINT Tools!)",
            "thumbnail": "https://i.ytimg.com/vi/6o9hA1WcGyo/hqdefault.jpg",
            "duration": "4:54"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A5tCysAw9BKl7B5G2Xdm2Ph",
        "title": "Wi-Fi Security and Hacking Tutorial For Beginners",
        "thumbnail": "https://i.ytimg.com/vi/IypAZUKSaRQ/hqdefault.jpg",
        "videoCount": 9,
        "videos": [
          {
            "id": "IypAZUKSaRQ",
            "title": "What is Wi-Fi? Definition, Hacking, Security, and Generations Explained",
            "thumbnail": "https://i.ytimg.com/vi/IypAZUKSaRQ/hqdefault.jpg",
            "duration": "15:37"
          },
          {
            "id": "XEj47fqXZ_E",
            "title": "How Wi-Fi Works? From Hack!ng to Security (Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/XEj47fqXZ_E/hqdefault.jpg",
            "duration": "16:21"
          },
          {
            "id": "pyWC7MA0TqI",
            "title": "Is Wi-Fi Dangerous? How to Stay Safe and Explore Alternatives",
            "thumbnail": "https://i.ytimg.com/vi/pyWC7MA0TqI/hqdefault.jpg",
            "duration": "11:25"
          },
          {
            "id": "Xe7lWsFaovM",
            "title": "How Hackers Exploit WiFi: Types of Wireless Threats and Methods",
            "thumbnail": "https://i.ytimg.com/vi/Xe7lWsFaovM/hqdefault.jpg",
            "duration": "16:41"
          },
          {
            "id": "wsa8N_lREN8",
            "title": "2-Hour WiFi Hacking Course: Master WiFi Security from Scratch! (2025)",
            "thumbnail": "https://i.ytimg.com/vi/wsa8N_lREN8/hqdefault.jpg",
            "duration": "1:29:18"
          },
          {
            "id": "SdLizAOj930",
            "title": "How to Change Your Wi-Fi Mode with Easy Steps? (Manage Mode vs Monitor Mode)",
            "thumbnail": "https://i.ytimg.com/vi/SdLizAOj930/hqdefault.jpg",
            "duration": "6:58"
          },
          {
            "id": "fmExA_LPO0Y",
            "title": "How to Install Wi-Fi Adapter Drivers on Linux – Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/fmExA_LPO0Y/hqdefault.jpg",
            "duration": "7:37"
          },
          {
            "id": "kurykqhcINI",
            "title": "How Hackers Disrupt Wi-Fi Networks: The Threats You Need to Know",
            "thumbnail": "https://i.ytimg.com/vi/kurykqhcINI/hqdefault.jpg",
            "duration": "7:04"
          },
          {
            "id": "Oux0RPgJnYY",
            "title": "How to Secure Your Wi-Fi: The Ultimate Guide to Protection & Protocols",
            "thumbnail": "https://i.ytimg.com/vi/Oux0RPgJnYY/hqdefault.jpg",
            "duration": "14:42"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A7uwLEwMbIi7kh4G5pptxex",
        "title": "Advanced Networking Tutorial - WsCube CyberSecurity",
        "thumbnail": "https://i.ytimg.com/vi/PA76AVgay1A/hqdefault.jpg",
        "videoCount": 9,
        "videos": [
          {
            "id": "PA76AVgay1A",
            "title": "How Hackers Attack: Different Network Threats and How to Secure Against Them",
            "thumbnail": "https://i.ytimg.com/vi/PA76AVgay1A/hqdefault.jpg",
            "duration": "16:04"
          },
          {
            "id": "fY2frXDElDI",
            "title": "Master Threat Modeling and Security Architecture to Protect Your Systems",
            "thumbnail": "https://i.ytimg.com/vi/fY2frXDElDI/hqdefault.jpg",
            "duration": "12:13"
          },
          {
            "id": "hlL4suy4HPw",
            "title": "Why Wireless Security is Different: Challenges in Protecting RF Communications",
            "thumbnail": "https://i.ytimg.com/vi/hlL4suy4HPw/hqdefault.jpg",
            "duration": "8:03"
          },
          {
            "id": "Qw1KGud3Oeg",
            "title": "How Hackers Exploit Wireless Technology to Gain Control (and How to Secure It)",
            "thumbnail": "https://i.ytimg.com/vi/Qw1KGud3Oeg/hqdefault.jpg",
            "duration": "6:40"
          },
          {
            "id": "iyo6KJxB9gA",
            "title": "1G to 5G Evolution: The Drastic Evolution of Cellular Technologies",
            "thumbnail": "https://i.ytimg.com/vi/iyo6KJxB9gA/hqdefault.jpg",
            "duration": "6:30"
          },
          {
            "id": "vmcphr34rQs",
            "title": "Are CDMA & TDMA Secure? Exploring the Hidden Threats and Solutions",
            "thumbnail": "https://i.ytimg.com/vi/vmcphr34rQs/hqdefault.jpg",
            "duration": "6:51"
          },
          {
            "id": "Z2EA9AbdqF4",
            "title": "Is Your SMS Secure? Understanding Encryption & Authentication in Networks",
            "thumbnail": "https://i.ytimg.com/vi/Z2EA9AbdqF4/hqdefault.jpg",
            "duration": "7:00"
          },
          {
            "id": "NTzEfj4hp0A",
            "title": "Network Security Unveiled: How Regulations & Market Trends Shape the Future",
            "thumbnail": "https://i.ytimg.com/vi/NTzEfj4hp0A/hqdefault.jpg",
            "duration": "6:01"
          },
          {
            "id": "m1iA2YmK99o",
            "title": "How to Secure Wireless Networks: Key Concepts & Solutions",
            "thumbnail": "https://i.ytimg.com/vi/m1iA2YmK99o/hqdefault.jpg",
            "duration": "7:15"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A5EuBTFVN_kfUsPzeBS0zze",
        "title": "Flight PYCS: Python for Cyber Security Course 🛫 (Beginner Takeoff)",
        "thumbnail": "https://i.ytimg.com/vi/oyCAXV0Om-w/hqdefault.jpg",
        "videoCount": 28,
        "videos": [
          {
            "id": "oyCAXV0Om-w",
            "title": "Introduction to PYCS (What You’ll Learn in This Series?)",
            "thumbnail": "https://i.ytimg.com/vi/oyCAXV0Om-w/hqdefault.jpg",
            "duration": "1:35"
          },
          {
            "id": "10JWFgjowTA",
            "title": "What is Python & Exploring Why Hackers Love It - PYCS Ep.1",
            "thumbnail": "https://i.ytimg.com/vi/10JWFgjowTA/hqdefault.jpg",
            "duration": "8:55"
          },
          {
            "id": "SJ4cZ7lMP-Q",
            "title": "Complete PyCharm Installation on Windows (Latest Version) - PYCS Ep:2",
            "thumbnail": "https://i.ytimg.com/vi/SJ4cZ7lMP-Q/hqdefault.jpg",
            "duration": "5:34"
          },
          {
            "id": "kLW5p9oATnM",
            "title": "How to Easily Download, Install, and Set Up PyCharm on Ubuntu (Linux) - PYCS Ep. 3",
            "thumbnail": "https://i.ytimg.com/vi/kLW5p9oATnM/hqdefault.jpg",
            "duration": "5:08"
          },
          {
            "id": "vwfLCwnuI4k",
            "title": "How to Run Python Program (.py files) on Windows or Linux | PYCS - Ep.4",
            "thumbnail": "https://i.ytimg.com/vi/vwfLCwnuI4k/hqdefault.jpg",
            "duration": "8:02"
          },
          {
            "id": "rZ5YJ5APIR0",
            "title": "Master Python Syntax: Complete Guide in 15 Minutes - PYCS 5",
            "thumbnail": "https://i.ytimg.com/vi/rZ5YJ5APIR0/hqdefault.jpg",
            "duration": "14:37"
          },
          {
            "id": "ZM10URTDkX8",
            "title": "Variables and Data Types in Python: What They Are and How to Use Them - PYCS 6",
            "thumbnail": "https://i.ytimg.com/vi/ZM10URTDkX8/hqdefault.jpg",
            "duration": "10:32"
          },
          {
            "id": "N-H0vUEqotI",
            "title": "What Are Numbers in Python? Int, Float, and Complex Explained - PYCS 7",
            "thumbnail": "https://i.ytimg.com/vi/N-H0vUEqotI/hqdefault.jpg",
            "duration": "3:47"
          },
          {
            "id": "BJMS9VKFDP4",
            "title": "How to Format Strings in Python: Explained with Real-World Examples (PYCS 8)",
            "thumbnail": "https://i.ytimg.com/vi/BJMS9VKFDP4/hqdefault.jpg",
            "duration": "3:30"
          },
          {
            "id": "ybsGc7bVY3I",
            "title": "What is Boolean in Python and How to use them for Hacking? | Python for Cybersecurity Ep 9",
            "thumbnail": "https://i.ytimg.com/vi/ybsGc7bVY3I/hqdefault.jpg",
            "duration": "5:23"
          },
          {
            "id": "HH3tERL_t0c",
            "title": "What Are Tuples in Python? Explained with Examples | Python for Cybersecurity Ep 10",
            "thumbnail": "https://i.ytimg.com/vi/HH3tERL_t0c/hqdefault.jpg",
            "duration": "2:48"
          },
          {
            "id": "ITP1FMhCTus",
            "title": "How to Create and Modify Lists in Python (Practical Guide) | Python for Cybersecurity Ep 11",
            "thumbnail": "https://i.ytimg.com/vi/ITP1FMhCTus/hqdefault.jpg",
            "duration": "14:47"
          },
          {
            "id": "j6ApsXojMUs",
            "title": "What is a Dictionary in Python? How to Create and Access It | Python for Cybersecurity Ep 12",
            "thumbnail": "https://i.ytimg.com/vi/j6ApsXojMUs/hqdefault.jpg",
            "duration": "5:11"
          },
          {
            "id": "GSw9xEZ5e24",
            "title": "What Are Sets in Python and How to Use & Optimize Them? | Python for Cybersecurity Ep. 13",
            "thumbnail": "https://i.ytimg.com/vi/GSw9xEZ5e24/hqdefault.jpg",
            "duration": "7:28"
          },
          {
            "id": "rYXO7utByH0",
            "title": "If, Else, and Elif Conditional Statements in Python: What They Are and How to Use Them | Ep. 14",
            "thumbnail": "https://i.ytimg.com/vi/rYXO7utByH0/hqdefault.jpg",
            "duration": "8:25"
          },
          {
            "id": "MPccr8SiDOs",
            "title": "What is Loops in Python? | For Loop, While Loop Explained in 10 Minutes (PYCS Ep.15)",
            "thumbnail": "https://i.ytimg.com/vi/MPccr8SiDOs/hqdefault.jpg",
            "duration": "12:08"
          },
          {
            "id": "I9p7R-PCnjc",
            "title": "File Handling in Python: How to Read and Write Files in Python (Full Tutorial) - PYCS Ep.16",
            "thumbnail": "https://i.ytimg.com/vi/I9p7R-PCnjc/hqdefault.jpg",
            "duration": "10:23"
          },
          {
            "id": "XmeGs_Or3VA",
            "title": "What Are User Input in Python? How to Capture and Use in Python | Python for Cybersecurity Ep.17",
            "thumbnail": "https://i.ytimg.com/vi/XmeGs_Or3VA/hqdefault.jpg",
            "duration": "5:05"
          },
          {
            "id": "T7YTwfWo770",
            "title": "Python Error Handling Explained: Try, Except, and Beyond | Python for Cybersecurity Ep. 18",
            "thumbnail": "https://i.ytimg.com/vi/T7YTwfWo770/hqdefault.jpg",
            "duration": "4:43"
          },
          {
            "id": "YiDGD4QeJvE",
            "title": "What are Functions in Python: Code Reuse & Best Practices | Python for Cybersecurity Ep 19",
            "thumbnail": "https://i.ytimg.com/vi/YiDGD4QeJvE/hqdefault.jpg",
            "duration": "8:09"
          },
          {
            "id": "LWj708NOMDQ",
            "title": "What is PIP in Python? How to Install & How to Use PIP in Python? (Full Guide) | PYCS Ep 20",
            "thumbnail": "https://i.ytimg.com/vi/LWj708NOMDQ/hqdefault.jpg",
            "duration": "8:13"
          },
          {
            "id": "JTolIWblsfM",
            "title": "Top 10 Python Libraries You Must Know In 2025 For Hackers | Python for Cybersecurity Ep 21",
            "thumbnail": "https://i.ytimg.com/vi/JTolIWblsfM/hqdefault.jpg",
            "duration": "6:55"
          },
          {
            "id": "Rga4lZEWwxE",
            "title": "Automate H@cking Tasks using Subprocess in Python | Python for Cybersecurity Ep.22",
            "thumbnail": "https://i.ytimg.com/vi/Rga4lZEWwxE/hqdefault.jpg",
            "duration": "7:45"
          },
          {
            "id": "bbtwpUiuotc",
            "title": "Right Way to Change MAC Address using Python - 100% Working | Python for Cybersecurity Ep. 23",
            "thumbnail": "https://i.ytimg.com/vi/bbtwpUiuotc/hqdefault.jpg",
            "duration": "9:01"
          },
          {
            "id": "hPqDjQ9teig",
            "title": "Create an Anonymous Chatbox with Python in Just 10 Minutes | Python for Cybersecurity Ep.24",
            "thumbnail": "https://i.ytimg.com/vi/hPqDjQ9teig/hqdefault.jpg",
            "duration": "8:17"
          },
          {
            "id": "QK13JYoGn-Y",
            "title": "How to Create an IP Scanner and Automate Your Task with Python? (Full Process) | Learn Python Ep.25",
            "thumbnail": "https://i.ytimg.com/vi/QK13JYoGn-Y/hqdefault.jpg",
            "duration": "9:41"
          },
          {
            "id": "SNf_SCzVoSE",
            "title": "TRAIN Your CHATGPT with Python to Perform HACKING Task! (Educational Purposes) Ep.26",
            "thumbnail": "https://i.ytimg.com/vi/SNf_SCzVoSE/hqdefault.jpg",
            "duration": "8:16"
          },
          {
            "id": "oSGAr2FFpcE",
            "title": "How to Find Any Wi-Fi Password Using Python on Computer (Full Process) Ep.27",
            "thumbnail": "https://i.ytimg.com/vi/oSGAr2FFpcE/hqdefault.jpg",
            "duration": "6:18"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A4PnCgPfD0qAIHf4E06aS7y",
        "title": "Digital Forensics: Learn from Basics to Pro with WsCube Cybersecurity",
        "thumbnail": "https://i.ytimg.com/vi/8zxrd6O9QC0/hqdefault.jpg",
        "videoCount": 37,
        "videos": [
          {
            "id": "8zxrd6O9QC0",
            "title": "Digital Forensics Explained: Process, Techniques & Tools in 6 Minutes! - Ep.1",
            "thumbnail": "https://i.ytimg.com/vi/8zxrd6O9QC0/hqdefault.jpg",
            "duration": "6:33"
          },
          {
            "id": "unOeff8nEpg",
            "title": "How Many Types of Digital Forensics Are There? (Explained in Detail) - Ep. 2",
            "thumbnail": "https://i.ytimg.com/vi/unOeff8nEpg/hqdefault.jpg",
            "duration": "11:57"
          },
          {
            "id": "Tl2CXDuZFOc",
            "title": "Digital Forensics Full Roadmap: From 0 to Cyber Forensic Investigator (Beginners Guide).",
            "thumbnail": "https://i.ytimg.com/vi/Tl2CXDuZFOc/hqdefault.jpg",
            "duration": "11:49"
          },
          {
            "id": "5byiYisKzqo",
            "title": "5 Very Useful Digital Forensics Books for Beginners, Intermediate, and Advanced Hackers!",
            "thumbnail": "https://i.ytimg.com/vi/5byiYisKzqo/hqdefault.jpg",
            "duration": "4:30"
          },
          {
            "id": "QpAVcnUBqPU",
            "title": "Top 4 Best Digital Forensics Tools (You don't know about) Ep:3",
            "thumbnail": "https://i.ytimg.com/vi/QpAVcnUBqPU/hqdefault.jpg",
            "duration": "5:37"
          },
          {
            "id": "bQ2gCxW60zY",
            "title": "How Investigators Use Digital Forensics? (7 Process Revealed) - Ep. 4",
            "thumbnail": "https://i.ytimg.com/vi/bQ2gCxW60zY/hqdefault.jpg",
            "duration": "6:36"
          },
          {
            "id": "FTkYYqqQHdQ",
            "title": "Top 5 Data Recovery Techniques You NEED to Know!",
            "thumbnail": "https://i.ytimg.com/vi/FTkYYqqQHdQ/hqdefault.jpg",
            "duration": "8:56"
          },
          {
            "id": "lfDdrMKyD1o",
            "title": "How File Systems Work in Digital Forensics Investigations Ep 6",
            "thumbnail": "https://i.ytimg.com/vi/lfDdrMKyD1o/hqdefault.jpg",
            "duration": "9:09"
          },
          {
            "id": "EYGVP12ql2s",
            "title": "What is Mobile Device Forensics: Definition, Processes, Tools & Benefits (Full Tutorial) | Ep 7",
            "thumbnail": "https://i.ytimg.com/vi/EYGVP12ql2s/hqdefault.jpg",
            "duration": "11:38"
          },
          {
            "id": "nkkcQcl4vPU",
            "title": "Network Forensics Explained: What It Is, How to Use It, and Top Tools | Digital Forensic Course Ep 8",
            "thumbnail": "https://i.ytimg.com/vi/nkkcQcl4vPU/hqdefault.jpg",
            "duration": "7:34"
          },
          {
            "id": "k0MlD7dvmEE",
            "title": "What is Cloud Forensics? Methods, Challenges, & Solutions | Digital Forensics Course Ep.9",
            "thumbnail": "https://i.ytimg.com/vi/k0MlD7dvmEE/hqdefault.jpg",
            "duration": "8:05"
          },
          {
            "id": "I3QPqBLBjCo",
            "title": "If You Do Digital Forensics, You Must Know These Legal Secrets!",
            "thumbnail": "https://i.ytimg.com/vi/I3QPqBLBjCo/hqdefault.jpg",
            "duration": "5:37"
          },
          {
            "id": "c1Z58SKwfzA",
            "title": "How to Collect Digital Forensic Evidence: 5 Essential Tips | Digital Forensic Ep.11",
            "thumbnail": "https://i.ytimg.com/vi/c1Z58SKwfzA/hqdefault.jpg",
            "duration": "6:22"
          },
          {
            "id": "8JX3_gLfTzc",
            "title": "How to Perform Forensic Analysis of Malware: A Complete Guide | Digital Forensic Ep.12",
            "thumbnail": "https://i.ytimg.com/vi/8JX3_gLfTzc/hqdefault.jpg",
            "duration": "8:48"
          },
          {
            "id": "QHYspJ6wNec",
            "title": "Future Trends in Digital Forensics",
            "thumbnail": "https://i.ytimg.com/vi/QHYspJ6wNec/hqdefault.jpg",
            "duration": "7:31"
          },
          {
            "id": "fPPh-2yhldE",
            "title": "Digital Forensics 2025: Future Trends That Will Revolutionize Cybersecurity | Digital Forensic Ep.13",
            "thumbnail": "https://i.ytimg.com/vi/fPPh-2yhldE/hqdefault.jpg",
            "duration": "7:31"
          },
          {
            "id": "Q2T66dwM6w8",
            "title": "5 Digital Forensics Mistakes Every Beginner Must Avoid🔥| Digital Forensics Ep.14",
            "thumbnail": "https://i.ytimg.com/vi/Q2T66dwM6w8/hqdefault.jpg",
            "duration": "5:53"
          },
          {
            "id": "gZ5_YBEaaQk",
            "title": "How to Practically Analyze Logs and Metadata in Digital Files | Digital Forensic Ep. 17",
            "thumbnail": "https://i.ytimg.com/vi/gZ5_YBEaaQk/hqdefault.jpg",
            "duration": "11:11"
          },
          {
            "id": "qL2iRgBHhXY",
            "title": "How to do Image Forensics? What It Is, Complete Process, Tools, and Implementation | Ep.18",
            "thumbnail": "https://i.ytimg.com/vi/qL2iRgBHhXY/hqdefault.jpg",
            "duration": "5:21"
          },
          {
            "id": "_X4RmNpxWbM",
            "title": "How Encryption and Decryption Work in Digital Forensics? | Digital Forensic Ep.19",
            "thumbnail": "https://i.ytimg.com/vi/_X4RmNpxWbM/hqdefault.jpg",
            "duration": "7:52"
          },
          {
            "id": "RrvzKg4KGdQ",
            "title": "Building a Digital Forensics Lab",
            "thumbnail": "https://i.ytimg.com/vi/RrvzKg4KGdQ/hqdefault.jpg",
            "duration": "14:08"
          },
          {
            "id": "o-sT06RaVIk",
            "title": "Create Your Own Digital Forensics Lab and Extract Your First Piece of Data (Full Process) Ep.20",
            "thumbnail": "https://i.ytimg.com/vi/o-sT06RaVIk/hqdefault.jpg",
            "duration": "14:07"
          },
          {
            "id": "HtPsb6VJ41k",
            "title": "How to Use FTK Imager for Forensic Data Acquisition on Windows (Full Guide) | Digital Forensic Ep.23",
            "thumbnail": "https://i.ytimg.com/vi/HtPsb6VJ41k/hqdefault.jpg",
            "duration": "7:32"
          },
          {
            "id": "PJ0yjurLuB4",
            "title": "How to Create a Forensic Image of a Hard Drive: Step-by-Step Guide",
            "thumbnail": "https://i.ytimg.com/vi/PJ0yjurLuB4/hqdefault.jpg",
            "duration": "7:40"
          },
          {
            "id": "Ioea-dKfNig",
            "title": "Recovering Files Without Metadata: The Power of File Carving (Techniques Explained) Ep. 21",
            "thumbnail": "https://i.ytimg.com/vi/Ioea-dKfNig/hqdefault.jpg",
            "duration": "7:27"
          },
          {
            "id": "HEc4bdebTow",
            "title": "What is VOIP (Voice Over Internet Protocol) & How does it work?",
            "thumbnail": "https://i.ytimg.com/vi/HEc4bdebTow/hqdefault.jpg",
            "duration": "7:38"
          },
          {
            "id": "qHDtZq5Bg9E",
            "title": "How to Recover Any Deleted Files Using PhotoRec in 10 Minutes (Full Guide) | Digital Forensic Ep.26",
            "thumbnail": "https://i.ytimg.com/vi/qHDtZq5Bg9E/hqdefault.jpg",
            "duration": "7:56"
          },
          {
            "id": "iiPs4tlLsUo",
            "title": "How Supply Chain Attacks Work & How to Stop Them with Digital Forensics",
            "thumbnail": "https://i.ytimg.com/vi/iiPs4tlLsUo/hqdefault.jpg",
            "duration": "7:47"
          },
          {
            "id": "mgLmxJwcg_w",
            "title": "Forensic Investigation of Data Breaches | Digital Forensic Explained!",
            "thumbnail": "https://i.ytimg.com/vi/mgLmxJwcg_w/hqdefault.jpg",
            "duration": "5:34"
          },
          {
            "id": "li_rIOHyiCg",
            "title": "With AI, Anyone Can Become a PRO in Digital Forensics (AI Guide 2025)",
            "thumbnail": "https://i.ytimg.com/vi/li_rIOHyiCg/hqdefault.jpg",
            "duration": "8:45"
          },
          {
            "id": "wzOIKsCz5SM",
            "title": "Email Header Analysis Tutorial: What It Is & How to Analyze It!",
            "thumbnail": "https://i.ytimg.com/vi/wzOIKsCz5SM/hqdefault.jpg",
            "duration": "5:10"
          },
          {
            "id": "hldpdILfvU8",
            "title": "How to Conduct Chat Application Forensic Analysis Like a Pro (Easy Tips)",
            "thumbnail": "https://i.ytimg.com/vi/hldpdILfvU8/hqdefault.jpg",
            "duration": "6:30"
          },
          {
            "id": "mkP7c13i6Cs",
            "title": "How to Analyze Digital Audio Forensically? Expert Tips & Techniques!",
            "thumbnail": "https://i.ytimg.com/vi/mkP7c13i6Cs/hqdefault.jpg",
            "duration": "5:08"
          },
          {
            "id": "eqvG6ZGxyVU",
            "title": "How Create a Standout Digital Forensics Portfolio (Proven Process!)",
            "thumbnail": "https://i.ytimg.com/vi/eqvG6ZGxyVU/hqdefault.jpg",
            "duration": "5:38"
          },
          {
            "id": "pln2zof5nSM",
            "title": "WannaCry Ransomware: How One Virus Shut Down the World! (Case Study)",
            "thumbnail": "https://i.ytimg.com/vi/pln2zof5nSM/hqdefault.jpg",
            "duration": "8:07"
          },
          {
            "id": "zvhKnkfIAsw",
            "title": "Future of Digital Forensics in 2025: Opportunities & Risks",
            "thumbnail": "https://i.ytimg.com/vi/zvhKnkfIAsw/hqdefault.jpg",
            "duration": "5:03"
          },
          {
            "id": "5G2KCE3mvjQ",
            "title": "How Hashing Keeps Your Data Safe from Hackers!",
            "thumbnail": "https://i.ytimg.com/vi/5G2KCE3mvjQ/hqdefault.jpg",
            "duration": "6:18"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A7vbU7dcbgsZYcYl2ONWNb5",
        "title": "Free Cyber Security & Ethical Hacking Popular Courses: Beginner to Pro",
        "thumbnail": "https://i.ytimg.com/vi/Zdk01t_VTOA/hqdefault.jpg",
        "videoCount": 11,
        "videos": [
          {
            "id": "Zdk01t_VTOA",
            "title": "Phone Hacking Full Course - 3 HOURS | How to Hacker Hack Any Phone [Watch Before It’s Deleted]",
            "thumbnail": "https://i.ytimg.com/vi/Zdk01t_VTOA/hqdefault.jpg",
            "duration": "3:07:27"
          },
          {
            "id": "o-iHaBTCQSk",
            "title": "OSINT Full Practical Mini-Course for Beginners | Learn OSINT in 2025",
            "thumbnail": "https://i.ytimg.com/vi/o-iHaBTCQSk/hqdefault.jpg",
            "duration": "29:51"
          },
          {
            "id": "v3iUx2SNspY",
            "title": "Cyber Security Full Course for Beginners in 11 Hours - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/v3iUx2SNspY/hqdefault.jpg",
            "duration": "11:45:00"
          },
          {
            "id": "YrW77YPQAZw",
            "title": "Burp Suite Full Tutorial with Practical in 2 Hours (For Beginners) - 2025",
            "thumbnail": "https://i.ytimg.com/vi/YrW77YPQAZw/hqdefault.jpg",
            "duration": "1:42:31"
          },
          {
            "id": "pG2wDIG3Kww",
            "title": "Website Security Full Course in 1 Hour | How to Secure Any Website from Hackers",
            "thumbnail": "https://i.ytimg.com/vi/pG2wDIG3Kww/hqdefault.jpg",
            "duration": "1:36:15"
          },
          {
            "id": "J8odohybOIM",
            "title": "LINUX Full Course for Beginners in 2 HOURS - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/J8odohybOIM/hqdefault.jpg",
            "duration": "1:57:23"
          },
          {
            "id": "xYc4Tp-Rt8w",
            "title": "Ethical Hacking Full Course for Beginners to Pro in 3 Hours [Part-2] 🔥 - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/xYc4Tp-Rt8w/hqdefault.jpg",
            "duration": "3:52:44"
          },
          {
            "id": "cKEf8H9cQGM",
            "title": "Ethical Hacking Full Course for Beginners in 5 Hours [Part-1] 🔥 - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/cKEf8H9cQGM/hqdefault.jpg",
            "duration": "5:03:23"
          },
          {
            "id": "QaXZJO1WlRA",
            "title": "CyberSecurity Full Course with Live Training (6 Hours) | Learn Cybersecurity for Beginners - Part 2",
            "thumbnail": "https://i.ytimg.com/vi/QaXZJO1WlRA/hqdefault.jpg",
            "duration": "6:08:44"
          },
          {
            "id": "YXRc_BSLm08",
            "title": "Python for Cyber Security FULL Course in 3 Hours with Practical - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/YXRc_BSLm08/hqdefault.jpg",
            "duration": "3:06:00"
          },
          {
            "id": "VNvNuIDrZo0",
            "title": "Python for Cyber Security FULL Course in 3 Hours with Practical - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/VNvNuIDrZo0/hqdefault.jpg",
            "duration": "3:05:10"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A7RnPxB6Zx0wKFjFy75hCQs",
        "title": "Cyber Security Full New Course | 2025",
        "thumbnail": "https://i.ytimg.com/vi/yywMI4pQbbc/hqdefault.jpg",
        "videoCount": 50,
        "videos": [
          {
            "id": "yywMI4pQbbc",
            "title": "What is Cyber Security & What to Learn to Become a Cyber Analyst (Full Guide) | 2025",
            "thumbnail": "https://i.ytimg.com/vi/yywMI4pQbbc/hqdefault.jpg",
            "duration": "5:28"
          },
          {
            "id": "gXOethdl29c",
            "title": "If You Start Learning Cybersecurity, Know These Important Things First",
            "thumbnail": "https://i.ytimg.com/vi/gXOethdl29c/hqdefault.jpg",
            "duration": "6:56"
          },
          {
            "id": "AF_1E_5SfXg",
            "title": "What is Malware & It's Types: Spyware, Trojan, Worm, Adware, Rootkit Explained (Hindi)",
            "thumbnail": "https://i.ytimg.com/vi/AF_1E_5SfXg/hqdefault.jpg",
            "duration": "3:54"
          },
          {
            "id": "id9L71cOi2g",
            "title": "How Do Hackers Use PHISHING to Scam? What Are Phishing Attacks and How Can You Stop Them?",
            "thumbnail": "https://i.ytimg.com/vi/id9L71cOi2g/hqdefault.jpg",
            "duration": "4:15"
          },
          {
            "id": "h6ixITU-hE4",
            "title": "Ransomware Explained in 5 Minutes | What is a Ransomware Attack? | Ransomware Virus in Hindi",
            "thumbnail": "https://i.ytimg.com/vi/h6ixITU-hE4/hqdefault.jpg",
            "duration": "5:21"
          },
          {
            "id": "WO4M_A_mtBI",
            "title": "What is DOS Attack? How You Can Protect Yourself? | DDOS Attack Explained in 5 Minutes",
            "thumbnail": "https://i.ytimg.com/vi/WO4M_A_mtBI/hqdefault.jpg",
            "duration": "5:35"
          },
          {
            "id": "Vk6qJ7NFg9s",
            "title": "What is Social Engineering? How Most People Get Fooled by It - A to Z Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/Vk6qJ7NFg9s/hqdefault.jpg",
            "duration": "4:45"
          },
          {
            "id": "oyeTBjJk7CA",
            "title": "What Is Keylogger And How Does It Work? | Keylogger Explained in Hindi | Cyber Security Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/oyeTBjJk7CA/hqdefault.jpg",
            "duration": "4:53"
          },
          {
            "id": "baivvXP5td0",
            "title": "Don't Click Any Links; Otherwise, You Might Get Hacked - Here Are 4 Security Tips (Watch Now)",
            "thumbnail": "https://i.ytimg.com/vi/baivvXP5td0/hqdefault.jpg",
            "duration": "4:13"
          },
          {
            "id": "A4k3YGgctw8",
            "title": "Generate the WORLD's STRONGEST PASSWORD in 2 Minutes (No One Can Hack!)",
            "thumbnail": "https://i.ytimg.com/vi/A4k3YGgctw8/hqdefault.jpg",
            "duration": "7:18"
          },
          {
            "id": "ZURQ8y5kkio",
            "title": "Top 7 Tips for Safe Web Browsing | How to Browse the Internet safely? | Best Secure Browsers",
            "thumbnail": "https://i.ytimg.com/vi/ZURQ8y5kkio/hqdefault.jpg",
            "duration": "7:43"
          },
          {
            "id": "0YUKrV7dfQ4",
            "title": "8 Best FREE Security Tools That Everyone Must USE! (Secure Any Phone or Laptops)",
            "thumbnail": "https://i.ytimg.com/vi/0YUKrV7dfQ4/hqdefault.jpg",
            "duration": "4:41"
          },
          {
            "id": "26TnTF98MK0",
            "title": "What is Networking, Types of Networking, IP Addresses, Ports - All Doubts Cleared",
            "thumbnail": "https://i.ytimg.com/vi/26TnTF98MK0/hqdefault.jpg",
            "duration": "8:47"
          },
          {
            "id": "maSRL5vck9c",
            "title": "6 Important Things to Know About Network Security 🔥 | Cybersecurity Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/maSRL5vck9c/hqdefault.jpg",
            "duration": "6:59"
          },
          {
            "id": "Bc_zzQtN1WQ",
            "title": "How the Internet Actually Works: Layers of the Surface Web, Deep Web, and Dark Web",
            "thumbnail": "https://i.ytimg.com/vi/Bc_zzQtN1WQ/hqdefault.jpg",
            "duration": "6:43"
          },
          {
            "id": "6ZZW1f0ISn0",
            "title": "3 Different Types of Hackers You Must Know About (All Types of Hackers)",
            "thumbnail": "https://i.ytimg.com/vi/6ZZW1f0ISn0/hqdefault.jpg",
            "duration": "5:55"
          },
          {
            "id": "q4-b-3zgM4g",
            "title": "What is Recon and Footprinting? Uses and Types of Footprinting: Full Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/q4-b-3zgM4g/hqdefault.jpg",
            "duration": "9:45"
          },
          {
            "id": "x2EUiPbNhUs",
            "title": "What is Network Scanning? Types of Network Scanning and Its Methodology - All Concept Clear",
            "thumbnail": "https://i.ytimg.com/vi/x2EUiPbNhUs/hqdefault.jpg",
            "duration": "10:56"
          },
          {
            "id": "eg_NOEW4tgQ",
            "title": "3 Must-Do Steps Before Performing a Hacking Attack",
            "thumbnail": "https://i.ytimg.com/vi/eg_NOEW4tgQ/hqdefault.jpg",
            "duration": "5:05"
          },
          {
            "id": "pO8D8gaBRms",
            "title": "All About System Hacking | What is System Hacking? Definition and It's Methodology",
            "thumbnail": "https://i.ytimg.com/vi/pO8D8gaBRms/hqdefault.jpg",
            "duration": "5:22"
          },
          {
            "id": "sRFFamHhYu8",
            "title": "Top System Hacking 2025 Every Hacker Should Have Stay! (Hindi)",
            "thumbnail": "https://i.ytimg.com/vi/sRFFamHhYu8/hqdefault.jpg",
            "duration": "4:04"
          },
          {
            "id": "ur2zoQVdfD0",
            "title": "Ultimate Defense: Top System Hacking Countermeasures You Need!",
            "thumbnail": "https://i.ytimg.com/vi/ur2zoQVdfD0/hqdefault.jpg",
            "duration": "4:32"
          },
          {
            "id": "4dqFc2qBdEA",
            "title": "Top 8 Ethical Hacking Tools You Need to Know About in 20225",
            "thumbnail": "https://i.ytimg.com/vi/4dqFc2qBdEA/hqdefault.jpg",
            "duration": "4:52"
          },
          {
            "id": "L2vsdTyVsNs",
            "title": "11 Tips for Writing Better Cybersecurity and Ethical Hacking Report - Beginners Guide",
            "thumbnail": "https://i.ytimg.com/vi/L2vsdTyVsNs/hqdefault.jpg",
            "duration": "5:39"
          },
          {
            "id": "QZXOQxX0JFY",
            "title": "What is VAPT? Audit, Types and Process (Vulnerability Assessment & Penetration Testing)",
            "thumbnail": "https://i.ytimg.com/vi/QZXOQxX0JFY/hqdefault.jpg",
            "duration": "6:22"
          },
          {
            "id": "0ee6IuxfkTg",
            "title": "How to Perform VAPT Testing: 5 Essential Tips for Clear Understanding",
            "thumbnail": "https://i.ytimg.com/vi/0ee6IuxfkTg/hqdefault.jpg",
            "duration": "4:21"
          },
          {
            "id": "wybQYlfcyfs",
            "title": "4 Best Hacking Sites To Practice Your VAPT Testing 🔥",
            "thumbnail": "https://i.ytimg.com/vi/wybQYlfcyfs/hqdefault.jpg",
            "duration": "4:00"
          },
          {
            "id": "9FTgYvj3ucU",
            "title": "Top 4 Hacking Books for Learning Ethical Hacking (2 Minutes Guide)",
            "thumbnail": "https://i.ytimg.com/vi/9FTgYvj3ucU/hqdefault.jpg",
            "duration": "2:06"
          },
          {
            "id": "gWiwG-mto4U",
            "title": "What to Do After Hacking a Any Device: 4 Essential Tips",
            "thumbnail": "https://i.ytimg.com/vi/gWiwG-mto4U/hqdefault.jpg",
            "duration": "4:38"
          },
          {
            "id": "FsGukPw6tjQ",
            "title": "How to Access the DARK WEB Safely - Educational Guide",
            "thumbnail": "https://i.ytimg.com/vi/FsGukPw6tjQ/hqdefault.jpg",
            "duration": "6:33"
          },
          {
            "id": "eQJSDstqL-k",
            "title": "What is AAA Security? (Authentication, Authorization, & Accounting) | Computer Networking Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/eQJSDstqL-k/hqdefault.jpg",
            "duration": "5:08"
          },
          {
            "id": "HXGj_ARMpN8",
            "title": "What Is Cryptography & How Does It Work? Types of Cryptography (A to Z Guide)",
            "thumbnail": "https://i.ytimg.com/vi/HXGj_ARMpN8/hqdefault.jpg",
            "duration": "6:35"
          },
          {
            "id": "C4U0HkFR_og",
            "title": "What Does a HACKERS Actually Do? | Cybersecurity Career Paths and Job Role🤔",
            "thumbnail": "https://i.ytimg.com/vi/C4U0HkFR_og/hqdefault.jpg",
            "duration": "6:57"
          },
          {
            "id": "qnohS2jc9Zk",
            "title": "Top Access Security Techniques Hackers Don’t Want You to Know!",
            "thumbnail": "https://i.ytimg.com/vi/qnohS2jc9Zk/hqdefault.jpg",
            "duration": "4:34"
          },
          {
            "id": "vAL4JMNZbak",
            "title": "All About Hacking: What to Study, Job Roles & Career Scope (Simply Explained)",
            "thumbnail": "https://i.ytimg.com/vi/vAL4JMNZbak/hqdefault.jpg",
            "duration": "6:54"
          },
          {
            "id": "0VnonrKeBTA",
            "title": "Practical Guide: Securing Your Device with Network Security Techniques",
            "thumbnail": "https://i.ytimg.com/vi/0VnonrKeBTA/hqdefault.jpg",
            "duration": "7:47"
          },
          {
            "id": "-l2RiH5ZoCY",
            "title": "All About LINUX From Scratch in Easy Way - Beginners Guide",
            "thumbnail": "https://i.ytimg.com/vi/-l2RiH5ZoCY/hqdefault.jpg",
            "duration": "8:33"
          },
          {
            "id": "7irRoX4Dspw",
            "title": "Don't Fall for These Hacking Techniques: Explained in 6 Minutes",
            "thumbnail": "https://i.ytimg.com/vi/7irRoX4Dspw/hqdefault.jpg",
            "duration": "6:41"
          },
          {
            "id": "LuHj7kfNgAc",
            "title": "Enhance Linux Security Quickly on Desktop, Laptop, or Server (Practical Guide)",
            "thumbnail": "https://i.ytimg.com/vi/LuHj7kfNgAc/hqdefault.jpg",
            "duration": "5:36"
          },
          {
            "id": "qIcDz3_2wCE",
            "title": "14 Linux Commands Every HACKER Should Know (in 10 Minutes)",
            "thumbnail": "https://i.ytimg.com/vi/qIcDz3_2wCE/hqdefault.jpg",
            "duration": "9:37"
          },
          {
            "id": "CMer2DhA0s0",
            "title": "What is Penetration Testing? Skills to Learn, Career Paths & EH vs. Pen Testing",
            "thumbnail": "https://i.ytimg.com/vi/CMer2DhA0s0/hqdefault.jpg",
            "duration": "7:08"
          },
          {
            "id": "mbRaf5tD8Zo",
            "title": "If You’re Starting to Learn Ethical Hacking & Pen Testing, Follow This Process - Beginner’s Guide",
            "thumbnail": "https://i.ytimg.com/vi/mbRaf5tD8Zo/hqdefault.jpg",
            "duration": "5:34"
          },
          {
            "id": "-rphf3eP7E8",
            "title": "How to Use Reconnaissance for Information Gathering - Practical Guide",
            "thumbnail": "https://i.ytimg.com/vi/-rphf3eP7E8/hqdefault.jpg",
            "duration": "8:06"
          },
          {
            "id": "rUiIS9nkl20",
            "title": "Top 7 Tips to Improve Your Network Scanning Results! (PRO Guide)",
            "thumbnail": "https://i.ytimg.com/vi/rUiIS9nkl20/hqdefault.jpg",
            "duration": "6:25"
          },
          {
            "id": "OsbxFYpM6MI",
            "title": "What is Enumeration in Hacking? Types, Techniques, Tools (Beginners Guide)",
            "thumbnail": "https://i.ytimg.com/vi/OsbxFYpM6MI/hqdefault.jpg",
            "duration": "7:09"
          },
          {
            "id": "9jGU-Fd6w1A",
            "title": "10 Powerful Tools That Can Hack Easily (How to Use Them?) - FREE",
            "thumbnail": "https://i.ytimg.com/vi/9jGU-Fd6w1A/hqdefault.jpg",
            "duration": "6:08"
          },
          {
            "id": "YJUtFAO8ezk",
            "title": "Every System Hacking Technique Explained in Just 4 Minutes",
            "thumbnail": "https://i.ytimg.com/vi/YJUtFAO8ezk/hqdefault.jpg",
            "duration": "4:35"
          },
          {
            "id": "0ww2JuATkrk",
            "title": "How to Clear Logs and History on Linux & Windows System: Erase All Traces [Tutorial]",
            "thumbnail": "https://i.ytimg.com/vi/0ww2JuATkrk/hqdefault.jpg",
            "duration": "5:10"
          },
          {
            "id": "85L1Npz936o",
            "title": "What is the DIE TRIAD and How the DIE Triad Works: Everything You Need to Know",
            "thumbnail": "https://i.ytimg.com/vi/85L1Npz936o/hqdefault.jpg",
            "duration": "5:48"
          },
          {
            "id": "nbPMdgfxTj4",
            "title": "How to Perform Enumeration: Practical Guide with Tools & Techniques",
            "thumbnail": "https://i.ytimg.com/vi/nbPMdgfxTj4/hqdefault.jpg",
            "duration": "6:22"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A7mfaE9yax_86qz9pD1h2V5",
        "title": "WsCube Tech Podcast",
        "thumbnail": "https://i.ytimg.com/vi/ocDmB0muCC4/hqdefault.jpg",
        "videoCount": 3,
        "videos": [
          {
            "id": "ocDmB0muCC4",
            "title": "Cybersecurity Complete RoadMap for 2025 (From Basics to Advanced)",
            "thumbnail": "https://i.ytimg.com/vi/ocDmB0muCC4/hqdefault.jpg",
            "duration": "21:44"
          },
          {
            "id": "iGbcWR6gwV4",
            "title": "How an Indian Guy Hacked NASA? | His Full Journey from learning hacking to attacking - PodCast",
            "thumbnail": "https://i.ytimg.com/vi/iGbcWR6gwV4/hqdefault.jpg",
            "duration": "43:57"
          },
          {
            "id": "TAwHFwUXDNQ",
            "title": "How He Got a Job in Ethical Hacking Field? (Full Roadmap) | Career, Learning & Salary | Ws Podcast",
            "thumbnail": "https://i.ytimg.com/vi/TAwHFwUXDNQ/hqdefault.jpg",
            "duration": "18:13"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A4J7h4Fm92TEC00gfZUk7ls",
        "title": "Ethical Hacking Full Course for Beginners - 2025 Edition",
        "thumbnail": "https://i.ytimg.com/vi/cKEf8H9cQGM/hqdefault.jpg",
        "videoCount": 71,
        "videos": [
          {
            "id": "cKEf8H9cQGM",
            "title": "Ethical Hacking Full Course for Beginners in 5 Hours [Part-1] 🔥 - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/cKEf8H9cQGM/hqdefault.jpg",
            "duration": "5:03:23"
          },
          {
            "id": "xYc4Tp-Rt8w",
            "title": "Ethical Hacking Full Course for Beginners to Pro in 3 Hours [Part-2] 🔥 - 2025 Edition",
            "thumbnail": "https://i.ytimg.com/vi/xYc4Tp-Rt8w/hqdefault.jpg",
            "duration": "3:52:44"
          },
          {
            "id": "PhYmmD84oFY",
            "title": "20 Linux Commands Every H@cker Must Know (in 27 minutes)",
            "thumbnail": "https://i.ytimg.com/vi/PhYmmD84oFY/hqdefault.jpg",
            "duration": "27:17"
          },
          {
            "id": "yq7GoUeOCSY",
            "title": "How to be ANONYMOUS on the Internet? | Everything You Need to Know",
            "thumbnail": "https://i.ytimg.com/vi/yq7GoUeOCSY/hqdefault.jpg",
            "duration": "6:49"
          },
          {
            "id": "I2Wc43hr5NU",
            "title": "Fix APT-GET Update Error in KALI LINUX with Practical (100% Working)",
            "thumbnail": "https://i.ytimg.com/vi/I2Wc43hr5NU/hqdefault.jpg",
            "duration": "6:08"
          },
          {
            "id": "SxvcNE_hO0s",
            "title": "How to Host Websites with Apache Server? | Apache Tutorial for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/SxvcNE_hO0s/hqdefault.jpg",
            "duration": "10:11"
          },
          {
            "id": "0tItMU2RAyo",
            "title": "What is LINUX? Cool Features, History, and File System of Linux | Linux Explained",
            "thumbnail": "https://i.ytimg.com/vi/0tItMU2RAyo/hqdefault.jpg",
            "duration": "19:58"
          },
          {
            "id": "InTFmaWrwCE",
            "title": "OSI vs. TCP/IP: What is it & What's the Difference? - Full Explained",
            "thumbnail": "https://i.ytimg.com/vi/InTFmaWrwCE/hqdefault.jpg",
            "duration": "9:54"
          },
          {
            "id": "3pY4bPFelF8",
            "title": "IP Addresses Exposed: What is an IP Address, How to Use It, and Types of IP Addresses (Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/3pY4bPFelF8/hqdefault.jpg",
            "duration": "30:53"
          },
          {
            "id": "ab8DjM6Bq_s",
            "title": "What is a MAC Address and How Do I Find It? Full Explained",
            "thumbnail": "https://i.ytimg.com/vi/ab8DjM6Bq_s/hqdefault.jpg",
            "duration": "8:56"
          },
          {
            "id": "GiuJl_PTXVc",
            "title": "What is Domain and Domain Name System (DNS)? | How do Hackers Use It? (Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/GiuJl_PTXVc/hqdefault.jpg",
            "duration": "18:55"
          },
          {
            "id": "kICOES_jalw",
            "title": "How to DOWNLOAD & INSTALL Software in Linux? (Properly)",
            "thumbnail": "https://i.ytimg.com/vi/kICOES_jalw/hqdefault.jpg",
            "duration": "14:05"
          },
          {
            "id": "Ds_nV1zvMzg",
            "title": "Internet Layers: Surface Web, Deep Web & Dark Web (Explained)",
            "thumbnail": "https://i.ytimg.com/vi/Ds_nV1zvMzg/hqdefault.jpg",
            "duration": "13:03"
          },
          {
            "id": "vUQfA--yxT8",
            "title": "How HACKERS Change User-Agent Information in One Click! 😱 (Hide Yourself)",
            "thumbnail": "https://i.ytimg.com/vi/vUQfA--yxT8/hqdefault.jpg",
            "duration": "5:31"
          },
          {
            "id": "HVqxkdWARRw",
            "title": "How to Change Windows 10 MAC Address [Step-By-Step Guide]",
            "thumbnail": "https://i.ytimg.com/vi/HVqxkdWARRw/hqdefault.jpg",
            "duration": "19:21"
          },
          {
            "id": "CdcW8ZTC9aQ",
            "title": "Proxy vs VPN: What are the main differences? - Reality Explained",
            "thumbnail": "https://i.ytimg.com/vi/CdcW8ZTC9aQ/hqdefault.jpg",
            "duration": "19:06"
          },
          {
            "id": "pG2wDIG3Kww",
            "title": "Website Security Full Course in 1 Hour | How to Secure Any Website from Hackers",
            "thumbnail": "https://i.ytimg.com/vi/pG2wDIG3Kww/hqdefault.jpg",
            "duration": "1:36:15"
          },
          {
            "id": "F5GfPz2fEig",
            "title": "What is a Router? How Does Router Work? Step-by-Step Guide",
            "thumbnail": "https://i.ytimg.com/vi/F5GfPz2fEig/hqdefault.jpg",
            "duration": "15:24"
          },
          {
            "id": "FXecrswW49M",
            "title": "What is Network Protocol, Types of Protocol, TCP vs UDP Works - Complete Concept",
            "thumbnail": "https://i.ytimg.com/vi/FXecrswW49M/hqdefault.jpg",
            "duration": "22:33"
          },
          {
            "id": "YJlqGW-JZSc",
            "title": "5 Dangerous HACKING Devices That Hackers Use the Most!!",
            "thumbnail": "https://i.ytimg.com/vi/YJlqGW-JZSc/hqdefault.jpg",
            "duration": "6:01"
          },
          {
            "id": "gAygs8ntBjw",
            "title": "HTTP Request and Response Explained in 25 Minutes - Full Overview",
            "thumbnail": "https://i.ytimg.com/vi/gAygs8ntBjw/hqdefault.jpg",
            "duration": "27:22"
          },
          {
            "id": "8DXbwYSX7jQ",
            "title": "Top 5 CMS Platforms Hacking Tools Every Hacker Should Know",
            "thumbnail": "https://i.ytimg.com/vi/8DXbwYSX7jQ/hqdefault.jpg",
            "duration": "4:22"
          },
          {
            "id": "Ra3dZpVePD0",
            "title": "How do most hackers hack e-commerce websites like Amazon, Myntra, and Flipkart?",
            "thumbnail": "https://i.ytimg.com/vi/Ra3dZpVePD0/hqdefault.jpg",
            "duration": "4:49"
          },
          {
            "id": "j_vJIHUAqZE",
            "title": "Master Real Hacking with AI 🤖 | Level up Your Skills with AI Expertise (Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/j_vJIHUAqZE/hqdefault.jpg",
            "duration": "8:53"
          },
          {
            "id": "b5dUUhy0p6Y",
            "title": "Big Reasons You Are Not Getting Cyber Security Jobs (Hackers, Stop Doing This!)",
            "thumbnail": "https://i.ytimg.com/vi/b5dUUhy0p6Y/hqdefault.jpg",
            "duration": "12:01"
          },
          {
            "id": "Co6cktrXW6o",
            "title": "You want Privacy? Secure Your Drupal Website in just 2 Minutes with this method",
            "thumbnail": "https://i.ytimg.com/vi/Co6cktrXW6o/hqdefault.jpg",
            "duration": "2:51"
          },
          {
            "id": "G-O_S-PJbyw",
            "title": "Steps You Should Follow To Test a PrestaShop Website (Full Practical)",
            "thumbnail": "https://i.ytimg.com/vi/G-O_S-PJbyw/hqdefault.jpg",
            "duration": "3:23"
          },
          {
            "id": "5y3YD1Tj6U8",
            "title": "These Technical Skills You Must Have for the Cyber Security Field?(Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/5y3YD1Tj6U8/hqdefault.jpg",
            "duration": "6:01"
          },
          {
            "id": "WOkDAgVq1dk",
            "title": "Android Architecture: Layers and Important Components (Full Explained) | Mobile Hacking",
            "thumbnail": "https://i.ytimg.com/vi/WOkDAgVq1dk/hqdefault.jpg",
            "duration": "5:32"
          },
          {
            "id": "z0W4hXG9iro",
            "title": "What is Virtualization Technology? | Virtualization for Hacking - Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/z0W4hXG9iro/hqdefault.jpg",
            "duration": "4:39"
          },
          {
            "id": "yGvNPCroNb0",
            "title": "Will AI Replace Cyber Security Jobs? - Honest Truth | What Hackers Need to Know!",
            "thumbnail": "https://i.ytimg.com/vi/yGvNPCroNb0/hqdefault.jpg",
            "duration": "6:54"
          },
          {
            "id": "vIsrCl0P3Js",
            "title": "Mobile Phone Hack कैसे होता है? | How Hackers Hacking Mobile in 2025 | Hacking Trick",
            "thumbnail": "https://i.ytimg.com/vi/vIsrCl0P3Js/hqdefault.jpg",
            "duration": "17:54"
          },
          {
            "id": "Xxvug1-0uOs",
            "title": "Best OPEN SOURCE Hacking Apps & Tools For Android 2025 (Part-2) - Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/Xxvug1-0uOs/hqdefault.jpg",
            "duration": "6:46"
          },
          {
            "id": "BYvHhzvzMKE",
            "title": "How to Install ANDROID on Any PC or Laptop with Proof 😍 (Step-by-Step Tutorial)",
            "thumbnail": "https://i.ytimg.com/vi/BYvHhzvzMKE/hqdefault.jpg",
            "duration": "7:07"
          },
          {
            "id": "bNUv_jMjWzc",
            "title": "If I Were to Start in Cyber Security, I'd Start Like This!",
            "thumbnail": "https://i.ytimg.com/vi/bNUv_jMjWzc/hqdefault.jpg",
            "duration": "9:31"
          },
          {
            "id": "7cpRI4UGo8A",
            "title": "If Your Phone Is Hacked, Try This Easy Method to Remove Hackers from Your Phone",
            "thumbnail": "https://i.ytimg.com/vi/7cpRI4UGo8A/hqdefault.jpg",
            "duration": "6:47"
          },
          {
            "id": "6ONSqRvPXyQ",
            "title": "These 7 Best FREE Open Source HACKING Apps For Android Users! [2025]",
            "thumbnail": "https://i.ytimg.com/vi/6ONSqRvPXyQ/hqdefault.jpg",
            "duration": "6:49"
          },
          {
            "id": "46yB1q4HdxI",
            "title": "Stay Safe with This Chrome Extension [2025] | These Extensions Are Useful!",
            "thumbnail": "https://i.ytimg.com/vi/46yB1q4HdxI/hqdefault.jpg",
            "duration": "5:35"
          },
          {
            "id": "8iWhiiOTTrY",
            "title": "Best FREE Hacking Resources to Learn Fast Ethical Hacking!",
            "thumbnail": "https://i.ytimg.com/vi/8iWhiiOTTrY/hqdefault.jpg",
            "duration": "6:41"
          },
          {
            "id": "IW54UqE8b9I",
            "title": "Mobile Spyware: How Hackers Can Hack Your Phone Without Touch?",
            "thumbnail": "https://i.ytimg.com/vi/IW54UqE8b9I/hqdefault.jpg",
            "duration": "6:18"
          },
          {
            "id": "9TT_uCV8C40",
            "title": "How to Hack Virtual Phone for Android Pentesting? | Full Practical",
            "thumbnail": "https://i.ytimg.com/vi/9TT_uCV8C40/hqdefault.jpg",
            "duration": "5:43"
          },
          {
            "id": "R_gZvSKxTC4",
            "title": "How to Install Kali Linux in 2025 (Latest Version) - A Beginners Guide",
            "thumbnail": "https://i.ytimg.com/vi/R_gZvSKxTC4/hqdefault.jpg",
            "duration": "4:25"
          },
          {
            "id": "65S0M-Y1L9M",
            "title": "Install MobSF for Free and Scan for Mobile Application Vulnerabilities",
            "thumbnail": "https://i.ytimg.com/vi/65S0M-Y1L9M/hqdefault.jpg",
            "duration": "5:22"
          },
          {
            "id": "NKpTUjpLG3g",
            "title": "Check All Website Vulnerabilities with One Hacking Tool (New Way)",
            "thumbnail": "https://i.ytimg.com/vi/NKpTUjpLG3g/hqdefault.jpg",
            "duration": "3:42"
          },
          {
            "id": "3b2qFzhZMXE",
            "title": "Do hacking practice with Krutrim AI for FREE (With Proof) - A Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/3b2qFzhZMXE/hqdefault.jpg",
            "duration": "6:45"
          },
          {
            "id": "K8XooyYwxNs",
            "title": "THESE Google Apps Are Spying on You! - And How to Stop It 🤔",
            "thumbnail": "https://i.ytimg.com/vi/K8XooyYwxNs/hqdefault.jpg",
            "duration": "6:37"
          },
          {
            "id": "bFMJxtCoCqQ",
            "title": "Make a Hacker Phone using Kali NetHunter (rootless) - Easy Steps",
            "thumbnail": "https://i.ytimg.com/vi/bFMJxtCoCqQ/hqdefault.jpg",
            "duration": "8:28"
          },
          {
            "id": "mLIQEBhgqZU",
            "title": "3 Malware Analysis Tools You Should Use for Security!",
            "thumbnail": "https://i.ytimg.com/vi/mLIQEBhgqZU/hqdefault.jpg",
            "duration": "5:15"
          },
          {
            "id": "B-WSv7nBA68",
            "title": "How to Scan Any Network Using Termux in Phone (Easy Step) - Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/B-WSv7nBA68/hqdefault.jpg",
            "duration": "7:45"
          },
          {
            "id": "_gdWAXlSI5Y",
            "title": "How to be Invisible Online using TOR 😈 (Easy Process)",
            "thumbnail": "https://i.ytimg.com/vi/_gdWAXlSI5Y/hqdefault.jpg",
            "duration": "3:46"
          },
          {
            "id": "NLGIvLfUV5A",
            "title": "FASTEST & EASY way to become a Cyber Analyst & get a JOB - 2025 Updated",
            "thumbnail": "https://i.ytimg.com/vi/NLGIvLfUV5A/hqdefault.jpg",
            "duration": "6:18"
          },
          {
            "id": "WW2D19A65Vk",
            "title": "Forget ChatGPT; try this AI search engine for hacking without limitations",
            "thumbnail": "https://i.ytimg.com/vi/WW2D19A65Vk/hqdefault.jpg",
            "duration": "5:06"
          },
          {
            "id": "rH5EmbO8Iso",
            "title": "How Hackers Hack Any Phone APK? | Hacker APK Ko Kaise Hack Karta Hai? (Full Guide)",
            "thumbnail": "https://i.ytimg.com/vi/rH5EmbO8Iso/hqdefault.jpg",
            "duration": "11:06"
          },
          {
            "id": "6xaAzxRE4Vk",
            "title": "AI के Free Feature से सीखो HACKING🔥| Learn Hacking with AI for FREE [2025]",
            "thumbnail": "https://i.ytimg.com/vi/6xaAzxRE4Vk/hqdefault.jpg",
            "duration": "4:45"
          },
          {
            "id": "7HAZtwGDfAI",
            "title": "How to Hack Any WIFI & Get Password with These 8 Tricks!",
            "thumbnail": "https://i.ytimg.com/vi/7HAZtwGDfAI/hqdefault.jpg",
            "duration": "12:45"
          },
          {
            "id": "byAiHlpdHAc",
            "title": "Cyber Security Interview: 10 Super Tips & Tricks to Crack Online Job Interviews",
            "thumbnail": "https://i.ytimg.com/vi/byAiHlpdHAc/hqdefault.jpg",
            "duration": "8:43"
          },
          {
            "id": "QtvQPmKtnvU",
            "title": "introduction of Apple iOS",
            "thumbnail": "https://i.ytimg.com/vi/QtvQPmKtnvU/hqdefault.jpg",
            "duration": "1:27"
          },
          {
            "id": "qWk1nFJeXjE",
            "title": "AI Tools for Hackers to Practice and Solve Doubts [FREE] – Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/qWk1nFJeXjE/hqdefault.jpg",
            "duration": "6:41"
          },
          {
            "id": "rgJOOytPigY",
            "title": "Linux Command Mastery for Hackers: APT, DPKG, GIT, and Python Pip (with Practical)",
            "thumbnail": "https://i.ytimg.com/vi/rgJOOytPigY/hqdefault.jpg",
            "duration": "10:06"
          },
          {
            "id": "pYhWXLqfZPE",
            "title": "4 FREE Port Forwarding Tools For Hackers! (How to use them?) - Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/pYhWXLqfZPE/hqdefault.jpg",
            "duration": "13:54"
          },
          {
            "id": "GftA8nv4FaM",
            "title": "How Hackers Watch All Your Activities and How to Keep Safe from Them?",
            "thumbnail": "https://i.ytimg.com/vi/GftA8nv4FaM/hqdefault.jpg",
            "duration": "8:51"
          },
          {
            "id": "tK0_40ALMmQ",
            "title": "Ethical Hacker VS. Cyber Analyst (Pros and Cons)",
            "thumbnail": "https://i.ytimg.com/vi/tK0_40ALMmQ/hqdefault.jpg",
            "duration": "6:24"
          },
          {
            "id": "gzOwDMhMcCA",
            "title": "Master NMAP: How It Works, Types of Networking, & Complete Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/gzOwDMhMcCA/hqdefault.jpg",
            "duration": "48:28"
          },
          {
            "id": "xsZsQZbWxg8",
            "title": "16 FREE Courses EVERY Hacker Must Do! (2025)",
            "thumbnail": "https://i.ytimg.com/vi/xsZsQZbWxg8/hqdefault.jpg",
            "duration": "8:05"
          },
          {
            "id": "lUhpsGYtWGQ",
            "title": "How to Detect Firewall Quickly Using This Method (Practical Guide!)",
            "thumbnail": "https://i.ytimg.com/vi/lUhpsGYtWGQ/hqdefault.jpg",
            "duration": "2:58"
          },
          {
            "id": "TsXgGvDknMI",
            "title": "Hacker GPT: Best AI Tools to Learn & Practice Hacking [FREE]",
            "thumbnail": "https://i.ytimg.com/vi/TsXgGvDknMI/hqdefault.jpg",
            "duration": "3:28"
          },
          {
            "id": "IF27WH-S_UQ",
            "title": "How to INSTALL World Most Anonymous OS? (Used by All Pro Hackers!)",
            "thumbnail": "https://i.ytimg.com/vi/IF27WH-S_UQ/hqdefault.jpg",
            "duration": "8:08"
          },
          {
            "id": "--sCK1G2iRc",
            "title": "Top 5 Hacking GUI Tools You Must Know in 2025",
            "thumbnail": "https://i.ytimg.com/vi/--sCK1G2iRc/hqdefault.jpg",
            "duration": "14:19"
          },
          {
            "id": "9Q1pMIjdzLw",
            "title": "What is RDP and How Do Hackers Access Remote Desktop Connections? (4 Steps to Stay Safe)",
            "thumbnail": "https://i.ytimg.com/vi/9Q1pMIjdzLw/hqdefault.jpg",
            "duration": "3:23"
          },
          {
            "id": "xe7QafiBC4w",
            "title": "What is Networking? Introduction to Networking | Types of Networking for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/xe7QafiBC4w/hqdefault.jpg",
            "duration": "14:32"
          },
          {
            "id": "e8iMt-VBPUU",
            "title": "What is a Port & How Does It Work? Types of Ports & Default Port Services (A to Z Guide)",
            "thumbnail": "https://i.ytimg.com/vi/e8iMt-VBPUU/hqdefault.jpg",
            "duration": "15:24"
          }
        ]
      },
      {
        "id": "PLwO5-rumi8A7TVRzfOD4OHabwJ0v1ZA81",
        "title": "Burp Suite Full Course for Beginners Friendly - 2024",
        "thumbnail": "https://i.ytimg.com/vi/hY_gzrTMn3U/hqdefault.jpg",
        "videoCount": 14,
        "videos": [
          {
            "id": "hY_gzrTMn3U",
            "title": "[NEW] Burp Suite Course for Beginners Friendly - 2024",
            "thumbnail": "https://i.ytimg.com/vi/hY_gzrTMn3U/hqdefault.jpg",
            "duration": "4:19"
          },
          {
            "id": "JSl_rQqRd58",
            "title": "Install BURP SUITE Professional on LINUX for FREE - Full Setup",
            "thumbnail": "https://i.ytimg.com/vi/JSl_rQqRd58/hqdefault.jpg",
            "duration": "13:58"
          },
          {
            "id": "1RjaQVLJOuY",
            "title": "All About Target Tab in BurpSuite Pro - Full Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/1RjaQVLJOuY/hqdefault.jpg",
            "duration": "12:48"
          },
          {
            "id": "QJWUMN2BOg4",
            "title": "BurpSuite Proxy Tab Explained: What is it, How It Works, How to Use It - Full Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/QJWUMN2BOg4/hqdefault.jpg",
            "duration": "11:24"
          },
          {
            "id": "GY9x9B25gE4",
            "title": "How to Use Burp Suite's Intruder Tab? | Burp Suite Tutorial for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/GY9x9B25gE4/hqdefault.jpg",
            "duration": "8:11"
          },
          {
            "id": "kpLmzBqUaJM",
            "title": "Finding BUG Using Repeater Tab (Burp Suite) - Full Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/kpLmzBqUaJM/hqdefault.jpg",
            "duration": "7:58"
          },
          {
            "id": "FVWHNyeLo84",
            "title": "How to FIND Website Bugs (And Fix Them) In 7 Minutes using Burp Suite | Full Guide",
            "thumbnail": "https://i.ytimg.com/vi/FVWHNyeLo84/hqdefault.jpg",
            "duration": "7:48"
          },
          {
            "id": "ID4xiib-oF4",
            "title": "How To Use Burp Suite Sequencer Module? | Burp Suite Tutorial for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/ID4xiib-oF4/hqdefault.jpg",
            "duration": "8:33"
          },
          {
            "id": "zoyUl4KZWig",
            "title": "Learn Burp Suite Decoder Tab in Just 5 Minutes with Practical [Full Tutorial]",
            "thumbnail": "https://i.ytimg.com/vi/zoyUl4KZWig/hqdefault.jpg",
            "duration": "5:41"
          },
          {
            "id": "4tsmRylCHg4",
            "title": "How to Intercept HTTPS Requests & Responses Using Burp Suite (Full Tutorial)",
            "thumbnail": "https://i.ytimg.com/vi/4tsmRylCHg4/hqdefault.jpg",
            "duration": "4:17"
          },
          {
            "id": "8fMABTDnUCU",
            "title": "How to Resend Individual Requests with Burp Repeater | Burp Suite Tutorial for Beginners",
            "thumbnail": "https://i.ytimg.com/vi/8fMABTDnUCU/hqdefault.jpg",
            "duration": "3:53"
          },
          {
            "id": "6xitwYEsK_8",
            "title": "6 Burp Suite PRO Tips and Tricks to Enhance Your Workflow 🔥",
            "thumbnail": "https://i.ytimg.com/vi/6xitwYEsK_8/hqdefault.jpg",
            "duration": "3:55"
          },
          {
            "id": "YrW77YPQAZw",
            "title": "Burp Suite Full Tutorial with Practical in 2 Hours (For Beginners) - 2025",
            "thumbnail": "https://i.ytimg.com/vi/YrW77YPQAZw/hqdefault.jpg",
            "duration": "1:42:31"
          },
          {
            "id": "mkmrkrF4G4g",
            "title": "Stop Using Burp Suite Like a Noob! Try 5 Hidden Features",
            "thumbnail": "https://i.ytimg.com/vi/mkmrkrF4G4g/hqdefault.jpg",
            "duration": "8:59"
          }
        ]
      }
    ]
  },
  {
    "id": "ai-engineering",
    "name": "AI Engineering",
    "icon": "https://ui-avatars.com/api/?name=AI&background=6366f1&color=fff&rounded=true&bold=true",
    "subscribers": "Curated Courses",
    "description": "Complete AI Engineering, Automations, GenAI, MLOps & AI SaaS courses.",
    "playlists": [
      {
        "id": "custom-ai-engineering-courses",
        "title": "AI Engineering Full Courses",
        "thumbnail": "https://i.ytimg.com/vi/e5ExoaAJtxc/hqdefault.jpg",
        "videoCount": 4,
        "videos": [
          {
            "id": "e5ExoaAJtxc",
            "title": "Learn AI From Zero in 2027 | Automations, Voice Agents, SaaS, Claude Code & Client Hunting",
            "thumbnail": "https://i.ytimg.com/vi/e5ExoaAJtxc/hqdefault.jpg",
            "duration": "27:31:52"
          },
          {
            "id": "okmuA99CXrc",
            "title": "AI Engineer Full Course 2027 | Python, Machine Learning, GenAI & MLOps | Simplilearn",
            "thumbnail": "https://i.ytimg.com/vi/okmuA99CXrc/hqdefault.jpg",
            "duration": "47:40:20"
          },
          {
            "id": "68FcZUpgC7w",
            "title": "AI Engineer Full Course | 16+ Hours | Beginner to Pro | Build Real AI Projects",
            "thumbnail": "https://i.ytimg.com/vi/68FcZUpgC7w/hqdefault.jpg",
            "duration": "16:04:14"
          },
          {
            "id": "U5zQzSqywEY",
            "title": "Artificial Intelligence Full Course for Beginners (FREE) | 12 Hours | Complete AI Course",
            "thumbnail": "https://i.ytimg.com/vi/U5zQzSqywEY/hqdefault.jpg",
            "duration": "11:44:21"
          }
        ]
      },
      {
        "id": "custom-saas-course",
        "title": "SaaS Course",
        "thumbnail": "https://i.ytimg.com/vi/zO1098PFOw8/hqdefault.jpg",
        "videoCount": 1,
        "videos": [
          {
            "id": "zO1098PFOw8",
            "title": "AI SaaS App Full Course | Launch Your AI Startup in Under 14 Days",
            "thumbnail": "https://i.ytimg.com/vi/zO1098PFOw8/hqdefault.jpg",
            "duration": "3:10:37"
          }
        ]
      }
    ]
  },
  {
    "id": "computer-apps",
    "name": "Computer App Courses",
    "icon": "https://ui-avatars.com/api/?name=CA&background=0ea5e9&color=fff&rounded=true&bold=true",
    "subscribers": "Curated Courses",
    "description": "MS Excel, MS Word & AWS Cloud beginner-to-advanced courses.",
    "playlists": [
      {
        "id": "custom-ms-excel-course",
        "title": "Microsoft Excel Complete Course",
        "thumbnail": "https://i.ytimg.com/vi/FtQk_tPnD4I/hqdefault.jpg",
        "videoCount": 1,
        "videos": [
          {
            "id": "FtQk_tPnD4I",
            "title": "Microsoft Excel Complete Course in Hindi | Beginner to Advanced Excel Full Tutorial (17 Hours)",
            "thumbnail": "https://i.ytimg.com/vi/FtQk_tPnD4I/hqdefault.jpg",
            "duration": "16:50:19"
          }
        ]
      },
      {
        "id": "PLLlhb7xWgBJo",
        "title": "MS WORD 28 DAYS COMPLETE COURSE",
        "thumbnail": "https://i.ytimg.com/vi/VO_npGyrzyc/hqdefault.jpg",
        "videoCount": 7,
        "videos": [
          {
            "id": "VO_npGyrzyc",
            "title": "MS Word Tables Layout Tab Complete Tutorial | Table Tools Layout in MS Word | Hindi",
            "thumbnail": "https://i.ytimg.com/vi/VO_npGyrzyc/hqdefault.jpg",
            "duration": "19:08"
          },
          {
            "id": "rxXU3xT4vUM",
            "title": "MS Word Insert Tab in Hindi | Pages & Tables Group Full Explanation | MS Word Tutorial",
            "thumbnail": "https://i.ytimg.com/vi/rxXU3xT4vUM/hqdefault.jpg",
            "duration": "21:48"
          },
          {
            "id": "ts115SrVD_A",
            "title": "MS Word Styles & Editing Group Tutorial in Hindi | Complete Guide for Beginners 2026 | Part 05",
            "thumbnail": "https://i.ytimg.com/vi/ts115SrVD_A/hqdefault.jpg",
            "duration": "17:04"
          },
          {
            "id": "qkdd_az-Ao0",
            "title": "MS Word Paragraph Group in Hindi | Bullets, Numbering & Alignment Tutorial | Part 4 2026",
            "thumbnail": "https://i.ytimg.com/vi/qkdd_az-Ao0/hqdefault.jpg",
            "duration": "16:43"
          },
          {
            "id": "dBuh7iLZHSc",
            "title": "MS Word Clipboard Group & Paste Special in Hindi Home Tab Complete Tutorial 2026 Part 3",
            "thumbnail": "https://i.ytimg.com/vi/dBuh7iLZHSc/hqdefault.jpg",
            "duration": "12:29"
          },
          {
            "id": "vblYf4ufKXs",
            "title": "MS Word Home Tab Font Group in Hindi Complete Tutorial 2026 | Part 2",
            "thumbnail": "https://i.ytimg.com/vi/vblYf4ufKXs/hqdefault.jpg",
            "duration": "13:55"
          },
          {
            "id": "dbIywMxF8GI",
            "title": "MS Word Full Course in Hindi | Introduction to Microsoft Word for Beginners 2026",
            "thumbnail": "https://i.ytimg.com/vi/dbIywMxF8GI/hqdefault.jpg",
            "duration": "12:32"
          }
        ]
      },
      {
        "id": "custom-aws-course",
        "title": "AWS Course",
        "thumbnail": "https://i.ytimg.com/vi/N4sJj-SxX00/hqdefault.jpg",
        "videoCount": 1,
        "videos": [
          {
            "id": "N4sJj-SxX00",
            "title": "AWS in ONE VIDEO 🔥 For Beginners 2026 [HINDI] | MPrashant",
            "thumbnail": "https://i.ytimg.com/vi/N4sJj-SxX00/hqdefault.jpg",
            "duration": "10:25:09"
          }
        ]
      }
    ]
  }
];
