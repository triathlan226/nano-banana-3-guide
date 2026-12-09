const pages = [
 {
  "group": "開場",
  "title": "Nano Banana 3",
  "note": "一支鉛筆插進水杯，看起來會在哪裡折彎？從這張圖開始，看 Gemini 如何把描述畫成影像，再把其中一部分交回你手上編輯。",
  "anchor": "hero",
  "media": [
   {
    "label": "水杯裡的折射",
    "url": "https://lh3.googleusercontent.com/VtBn_ZJCFKUooDL_eiz4smh6A0Xi704_P-QV-jszSSeWzEV83xWLOwLvObG4IhYjoin89b8aBlBKAYLQ-sZDiTcj081VYklzwF1uKTJL68e8SfD0wQ=w1440-rw-lo"
   }
  ],
  "cover": true
 },
 {
  "group": "開場",
  "title": "從一句話到一張能修改的圖",
  "note": "Nano Banana 3 是 Google DeepMind 的影像生成與編輯模型。看短片時，留意操作從描述整張圖，轉成直接指定畫面中的物件。",
  "anchor": "film",
  "media": [
   {
    "label": "官方介紹短片",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/uwpRY5kIsXgfeHEF/nano-banana__film__cutdown-loop__261208.webm"
   },
   {
    "label": "官網開場動畫",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/cdt7WLfcY95qSoAp/nano-banana__landing-page__hero-bg__wip__261203_2560p.webm#t=0.1"
   }
  ],
  "links": [
   [
    "觀看完整官方影片",
    "https://www.youtube.com/watch?v=Np09kWcQXzU"
   ]
  ]
 },
 {
  "group": "互動編輯",
  "title": "圈出要改的地方",
  "note": "點選、拖曳或塗畫，指明修改的位置。介紹時，可以先請朋友猜哪個物件會變。 官網互動以預先生成的結果模擬。",
  "anchor": "interactive-editing",
  "media": [
   {
    "label": "互動示範預覽",
    "url": "https://lh3.googleusercontent.com/pBUZs9eWdkgDsEYRP25fiEwqZdHuIN46h3GNHqRkDcQNt_h08SS8z2hcrsM9UfELYfpqYF2jsj_BDLgEZYv0a2KfAQJLK_DCWeUK5RLkpMKcGBoj=w1440-rw-lo"
   }
  ],
  "links": [
   [
    "到官網操作這個範例",
    "https://deepmind.google/models/nano-banana/nano-banana-3/#interactive-editing"
   ]
  ]
 },
 {
  "group": "互動編輯",
  "title": "把平面圖拆成圖層",
  "note": "把背景、物件與文字分開後，就能移動單一元素，或輸出帶透明背景的素材。 官網互動以預先生成的結果模擬。",
  "anchor": "transparency-and-layers-canvas",
  "media": [
   {
    "label": "互動示範預覽",
    "url": "https://lh3.googleusercontent.com/gJBNYAyBOVUkIDj-PV7APnGniqRqdbBd8np7y7daH64kcBYUA4Di1W6XzpZECliTIA5w5QrU_l-ieTFkp9A7My16TFfz4jXH2c8ytvOe0NCrJE8Q=w1440-rw-lo"
   }
  ],
  "links": [
   [
    "到官網操作這個範例",
    "https://deepmind.google/models/nano-banana/nano-banana-3/#transparency-and-layers-canvas"
   ]
  ]
 },
 {
  "group": "互動編輯",
  "title": "用色碼指定品牌色",
  "note": "色彩用十六進位色碼指定，字體風格則寫進提示詞。比對同一套設計換色前後的辨識度。 官網互動以預先生成的結果模擬。",
  "anchor": "color-and-font-control",
  "media": [
   {
    "label": "互動示範預覽",
    "url": "https://lh3.googleusercontent.com/4-P2BItIohTGRWuJQrycYseEiRvtBkcWGs5jixeFI5AGQSzClP_XjtZMVgjE6tDMGPvqI7_bWpvAkTcZP66_YsqWfpCOx7Y2e_Gnkcn9HhbdTYoYKg=w1440-rw-lo"
   }
  ],
  "links": [
   [
    "到官網操作這個範例",
    "https://deepmind.google/models/nano-banana/nano-banana-3/#color-and-font-control"
   ]
  ]
 },
 {
  "group": "互動編輯",
  "title": "連續修改同一張圖",
  "note": "每次只提一項修改，比較前後兩步。除了你要求改的地方，也看看背景、構圖與其他物件是否穩定。",
  "anchor": "precision-editing",
  "media": [
   {
    "label": "逐步編輯",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/9OslvbXKkBhq6QVO/rt-wm__nano-banana__editing__precision-editing__light__261208.webm#t=0.1"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "直接修改畫面文字",
  "note": "在 API 或 Google Flow 要求 SVG 輸出，可以取得可編輯文字。看換字之後，字體與周圍畫面如何配合。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "直接修改畫面文字",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/iHb15KopYnE0GW7w/rt-wm__nano-banana__svg__text-editing__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "移動光源",
  "note": "移動光源時，同時觀察亮部和暗部的變化。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "移動光源",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/gPZi85fI34TvicPY/rt-wm__nano-banana__svg__light__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "反射與折射",
  "note": "把透明或反光物件移到另一層前方，觀察後面的影像如何改變。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "反射與折射",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/6M76Rn7nUqI-E9v6/rt-wm__nano-banana__svg__reflection__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "物件與投影",
  "note": "拖動物件時，留意影子落在哪個表面，以及形狀如何改變。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "物件與投影",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/y9aJ_Ku0XtOszOPN/rt-wm__nano-banana__svg__shadow__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "把圖案貼上曲面",
  "note": "移動圖案時，沿著物件邊緣看紋理怎麼順著曲面彎折。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "把圖案貼上曲面",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/kYiCkWlHJ3rVW1wB/rt-wm__nano-banana__svg__wrapping__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "可編輯 SVG",
  "title": "前景與背景的遮擋",
  "note": "交換圖層順序，看同一個元素如何被遮住，又重新出現在前景。",
  "anchor": "vector-graphics",
  "media": [
   {
    "label": "前景與背景的遮擋",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/iQ8HBXv1Ldc1EYws/rt-wm__nano-banana__svg__layered-elements__16-9__261207.webm"
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "世界知識",
  "note": "先看物理現象是否畫對，再看畫面是否好看。以水杯為例，提示詞同時指定水面位置、鉛筆角度與入射光，三者共同決定折射畫面。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "鉛筆折射",
    "url": "https://lh3.googleusercontent.com/VtBn_ZJCFKUooDL_eiz4smh6A0Xi704_P-QV-jszSSeWzEV83xWLOwLvObG4IhYjoin89b8aBlBKAYLQ-sZDiTcj081VYklzwF1uKTJL68e8SfD0wQ=w1440-rw-lo",
    "note": "看水面交界處：同一支直鉛筆，露出水面與浸在水裡的兩段看起來錯開了。撰寫提示詞時，把水位、鉛筆角度與光線方向交代清楚。"
   },
   {
    "label": "磁力線與鐵屑",
    "url": "https://lh3.googleusercontent.com/BX5IaWT4S2wUsWVniowzQI68NhnwwOrmO1MAi09RKkYQmDr2qYVyfF_wVli87y_UqP9jwl3Gp8IilY2AdmCk__EAiSqYjysdIOIgTWl5eAxVNJdH5D4=w1440-rw-lo",
    "note": "先找磁鐵的兩極，再沿著鐵屑形成的弧線移動視線，觀察哪些地方排列最密。"
   },
   {
    "label": "水面上的胡椒",
    "url": "https://lh3.googleusercontent.com/slzIs8MYMyfvhZRCA1_Z8hOSnzGzrelj-eDtN0z1QUwdSQ6AN80O5t9j7kqYo4l_uNQJonepcoTFxVaYwf08ulJovNrQydc9aqjM07XV81dX28nEog=w1440-rw-lo",
    "note": "注意液滴落下的位置和胡椒退開的方向。要呈現表面張力差，可以在提示詞裡指定俯視鏡位與接觸的瞬間。"
   },
   {
    "label": "植物氣孔",
    "url": "https://lh3.googleusercontent.com/7Ze3KegG2k-pTxXQopuQesFrsoF41Hkz2G5ngUeKUYfL176lQ4tBFWYHAKAj4MMnKKmc5LPx4AcrvaRZppkeLsZMcPnON-mm_lcUOSzfgG3Mg_DG=w1440-rw-lo",
    "note": "找到成對的保衛細胞，再看中間的小孔。顯微影像的說服力來自結構關係，鮮明的配色只是輔助。"
   },
   {
    "label": "洋蔥細胞質壁分離",
    "url": "https://lh3.googleusercontent.com/HkOC0fyNOlfOEwirrEJS_WQCLyIj4Yvj1X_fkZ8tvGbxXUx8gtWlicZ6Gh1WGMgzJKGnqeAKQlSv9K8iR4LAercTyGZQFAjCkcCEMb_J3OqyaLasVQ=w1440-rw-lo",
    "note": "看紫色細胞內容物和外側細胞壁之間的空隙。這個例子用顯微鏡視角呈現質壁分離。"
   },
   {
    "label": "階梯狀石灰華池",
    "url": "https://lh3.googleusercontent.com/NhYPjA5oiVunOxz39qk97xyrG_99HkdzCL_g6LcVMKWncjfW4mVIzFwBvwd34QEkYcBkCZGSJDWNv4NxA_C0Dk7t-jfq9GJyhWLfwWSEnySVRenn=w1440-rw-lo",
    "note": "沿著土耳其藍的池緣逐層往下看。提示詞能同時指定自然地貌和紙雕模型的表現手法。"
   },
   {
    "label": "巨石間的石屋",
    "url": "https://lh3.googleusercontent.com/1ilUYTme1QuQi9tCQZA6Ik1vSa-YRXLlVrYw80Vr7EUEmXy-UajJl56CB7PJr-xraOdw_GP5OsBmlgvLEahJfmxjLNwZBBYZrWqceqBOFODFGhdTqA=w1440-rw-lo",
    "note": "這張水彩畫描繪葡萄牙的巨石屋 Casa do Penedo。認地點時，可以先看巨石與屋身的位置關係。"
   },
   {
    "label": "龍血樹",
    "url": "https://lh3.googleusercontent.com/Mpg_NQWtHyhzr9hNorsn08fXIDvMYK_m6sq0GDtpVrnXNGz1TMANa7PnNOSjP-7KaJ0Dn3z1xsQW_7JtjBFQT6EaqxHLdFU3iK8HA8Th5VVRu6bS=w1440-rw-lo",
    "note": "留意樹枝在哪裡分叉，又如何撐起傘狀樹冠。介紹植物時，外形特徵比背景顏色更值得核對。"
   }
  ],
  "links": [
   [
    "對照官網提示詞",
    "https://deepmind.google/models/nano-banana/nano-banana-3/#capabilities"
   ]
  ]
 },
 {
  "group": "生成能力",
  "title": "品牌與風格",
  "note": "先打開參考圖，再回到成品，找出哪些配色、紋理和形狀被延伸到新的商品上。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "Studio Trace",
    "url": "https://lh3.googleusercontent.com/0ecrGcFcjMxk_160G8l6rapXMC2DknLYAqqfSSvo36fuUtlZgUU09QAO-YXh6-zai73pl8jQfCo3c3KZrcvJIIiF0wSMzxxoBSJ60sGBJfeX5X5ueQ=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/6hflSZEwuAevcsVEtz6pNcYOmV22p_cq4--yGoGxyR6jm4YcaH1-DaSqCRn1orZf5n4rEr6tXqARPoVZxlee-PMRO1bp3mZBCEin1I-9mYtzJ58Pr2s=w1440-rw-lo",
     "https://lh3.googleusercontent.com/b5FqP0YKShHX3yKqfnDa6_q-vyUcvxB6PgSn0NItyHH7aifkuEDsI22FwIsGpi4VF2JwhBD6pL13JhrK4ULQGzaPb2ci6jwTcsaSqZbXbEVl3yQM=w1440-rw-lo"
    ]
   },
   {
    "label": "Studio Aka",
    "url": "https://lh3.googleusercontent.com/KbTTiqCdq527W7iVXF_MU9QH514awbzbBwYcpygAnfIWO7pc3E018gBR1gU740avDASb3ftIyA-w30QJhL3IOoyKlbXVwfSLmevm3PdMpxM_keOczg=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/lRkLM5Mt14gTdTnay4wFVVjWiF659nk677QNOxdO9VKvR_6KpDHy0lTk-dUwTvvXU1qsJCtAzXk0QMMtBLIeZR9TurBmgHUcURIr0mxkII3Xj_5H=w1440-rw-lo",
     "https://lh3.googleusercontent.com/duqqQwrHx2ShH33ISNBDtAbHm14eR07DYi2KCWrzGWPdGLP-8313h6t8WD1sv42DJZp4NDSnd-HCjW2Bz8nQcjEJP_CDCsFoA_u6hLYvM4qJ1h1_=w1440-rw-lo"
    ]
   },
   {
    "label": "Studio Silva",
    "url": "https://lh3.googleusercontent.com/c8sldsMH5mj7NhDN1PwiaIRav9zDZ-P47p7ZLLOWC9h-ZzeWKOk4kmzGCIKOzRYBHDt0na7Oq9TCYVC4oR0zcRBQ8cINsRpybq4j8je9Dh6LfLJq0A=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/shfNpr6k95uamDA52bIJTwWma6qslZeFq5hYSdQHOmt8WDwrDNzXTs0hUEuGglK8lYj4w1jAJIG81FzQKXWrtfgLjQV95enJHo0EpImPM0DO2k-yvw=w1440-rw-lo",
     "https://lh3.googleusercontent.com/r25ha0jK7Nio8HrZtGbcknKAB4uDrKXM5EPx1Y_HD-IjBlir3gnMHoAfYVfmF2RX8I12NFptWm0T1X8kDzb4ZAQsj9vGBHFZQ0K-Kp5YrkHx--3kzg=w1440-rw-lo"
    ]
   },
   {
    "label": "MOTHPIT",
    "url": "https://lh3.googleusercontent.com/jnv3aDuKyz2jpAVbebkwk62msQz7G_uwV3vxo6TD9aF5X69wWZYgPu3P2jl68cc1VZPs5QAU2gz7sT5GLXFKes4LzsvwgeFLuSfvvI_Cr-gBAlJIdA=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/WTGOsgaEpWNjCyX50h_A4LvzxnGyFCW6SXOBPVee7U-KtcmBq3Bmg14ix_s3KA8bEBGYiS7RbPQujsUFLU_Z2qAoW_LtoabjVYCc3NV-SP12GsAj1Q=w1440-rw-lo",
     "https://lh3.googleusercontent.com/5XNJhQpuBl6cCU7Haom5RnfeTFftm_8aEbK2GoPHHGGKyWa95UTs-SMcxrIm3nyeJGPDYqrR0nqQxpj2zRpRuIw6VFIFCTH-tCj_dqGkCxRB18XX5Q=w1440-rw-lo",
     "https://lh3.googleusercontent.com/LqJL1KioPCBz4n62MvB9SaENHI8_xbS65shFiY1haBnu_8BVYlg-x9EjlZ98L1BHAqJ3SivyATAHlJNOlbCiq07Vu2s-fkgLsyCdp0wtTxzCjG26uE4=w1440-rw-lo",
     "https://lh3.googleusercontent.com/F67reWbz4ePaz3PwugS1Jlh7fKQNioaHC2GLfIkvL8J5zzIvQ0a7yx6Y8zgCaBPKSSAZc1F_6Wm21FVya3sxdu4sH_M0B3mk6CeGVL5dtGcZQiCmMg=w1440-rw-lo",
     "https://lh3.googleusercontent.com/mTqZ6VYr-0wdFCwdPfYikkId4p8cCmi-EOs6dweOYocTBzXRdKDZm5R30Kd1y01iSyWdGX29EWbW4Va2_b3hxp7Myr3a7XgYeRphXrtrI2XqBDAZXw=w1440-rw-lo",
     "https://lh3.googleusercontent.com/Yi3_9NcJqXTHzJlCsuWDzwTc1dd68akJzHn7XxXj69lRspM2JuNMcOrtR5LKCR3JkjBTg99RurUkbC6wgrW_diqBhY7_-w37VOMrTcBfLv-_u1Cp=w1440-rw-lo",
     "https://lh3.googleusercontent.com/v70qvcuFfn323IFUS_-SfCIRH7W35X7HT1KuQIOPFtKpl31YvXLCaOFTIFHRL2hKWCAr-WVshH--Djdlya3t57JQGKZP6xwsWxyRgPwTHaL3eiuduQ=w1440-rw-lo",
     "https://lh3.googleusercontent.com/oIJFMCj7RsbVU3F3h0joQJAI_-bx2WmwxMz6Poj6fE5t4KsCqMaPCTtQPOzhT4p9dnbLsTUWPG7S6ajTTuCtG_k3wZr32NSi9Ics5BktN9WOXrI6Bnc=w1440-rw-lo"
    ]
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "翻譯與在地化",
  "note": "播放時盯住同一行文字，觀察語言改變後，字距、行長與整體版面如何配合。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "樓梯間的展館指標",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/Rus7UhLT--4d9rox/rt-wm__nano-banana__localization__01__261207.webm"
   },
   {
    "label": "場館導視系統",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/YeU36dm4y4CVaMtm/rt-wm__nano-banana__localization__02__261207.webm"
   },
   {
    "label": "幾何圖案書刊",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/1CYRRUaOofjtbLjm/rt-wm__nano-banana__localization__03__261207.webm"
   },
   {
    "label": "彩色票券",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/buBcrvZvdxLPLa6Y/rt-wm__nano-banana__localization__04__261207.webm"
   },
   {
    "label": "咖啡包裝系列",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/GyFicxO1PmADfT1a/rt-wm__nano-banana__localization__05__261207.webm"
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "主體一致性",
  "note": "比對輸入參考與不同角度的輸出。眼鏡的輪廓、行李箱的凹槽和服飾的細節都是可追蹤的特徵。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "人物群像",
    "url": "https://lh3.googleusercontent.com/BLgPw0PYOR1WqJF28RHW8HpJiWqG5E36aE2RfkL4oIz9WNsYQrrL_wxxP0ZzAlNzC6H3A1XF3lYot8Q_8RrEDxOnaX7f9g0QlSCSF92TVmoYx5KC_g=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/v54rI3ooK7ukGrEs8hX7M1zk-5rAglMvjKL127-3u16fkAofHdn7qRLiea8O1Ap0GKMvl_E0LwgM0Pq4zwP9k4RDhvq1W9xUtaz20O8vq4Z1Z_Zbow=w1440-rw-lo",
     "https://lh3.googleusercontent.com/rROlP3F3GhiVgdaEMzllqOKc9gLpQ3NCqjOEf-a_7CRCeYtOvbGhLrfeZR2WLfMI3nmONYF2pn0feveC7IFmYSkDLzwBWmr0CTtZ3kYNAA8GV6rioA=w1440-rw-lo",
     "https://lh3.googleusercontent.com/kQ5JteHHVYo_38BmDzE8Tlv90Z-CnYEcpu3KtwwLxgjlmremXMVxdGUB7NnAmB_zFQtTMTXyLxCKh1_9cko-ORls-0NxU_KXaVy5owrOMu3jc-iisI8=w1440-rw-lo",
     "https://lh3.googleusercontent.com/M2JT3O-2t8TrSmS0c8esZqfNALLdpOxgO2t3VLOV1iMBbiPZ44XCtju22hTy22OLarjcKxLn1Vvf-BxIM3mfi7DbmZxnYyoyfA91OwycyVOJeaH8=w1440-rw-lo",
     "https://lh3.googleusercontent.com/TuzTp9m-6i3mfimCmETLgWfJCUkVqmNIztDTgnWWAWK_BCIW8QnoO9te0Jz2YDZMJAvVtJ45MmfQUB2KsOxNo_lrLxNuIhQXA418d_VAH_XSnU6m=w1440-rw-lo"
    ]
   },
   {
    "label": "藍色眼鏡",
    "url": "https://lh3.googleusercontent.com/U6IuJ9f9qEg66iwTbJ7YmCE4W6m_JdaD_L70QEMThRoDPCLZubYiPVQcaT-2CxAHo9P98Cje3mGG_ACxeRLcNN5lYX98CeXBg6X1VMagXN0fP018iO0=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/VlRbW-rgDEMydLSXD9qqmOqSBmkl1V9r_SVAiuU1Nw64D8410pczLzE3cGYwxhJChEKGebGZ76q3KJNzNZZA-IRsHEywKtPKxnEkeWT9k7RImZVwRw=w1440-rw-lo"
    ]
   },
   {
    "label": "綠色行李箱",
    "url": "https://lh3.googleusercontent.com/ixIwwpYAuxt-TbC6sWtR1Oy5wzD3S4Wp-oIQASk9-Ox6rKnZsH-SyhxaxTRzehRB85vEEyxnZmJGknW7IZ7hqgzNpSBHSebjzpJGBRlUGVS70r1bkAI=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/iZNKaGgr9fNIs2fSUuA8iOOWurGXWvhsL3TFcRZgfG1xMl2rfjjCjIO9txxxbZ8vCXPOEjd0P4rQpfvmzPeSPYooqeb4Vqj1BTg_PmyZg_LnqXwnrA=w1440-rw-lo"
    ]
   },
   {
    "label": "拱廊中的西裝造型",
    "url": "https://lh3.googleusercontent.com/w5EFQQkeplggQKb5zDIcoO_tZ-vaLa8A3uJ3J2iZNNoDuIlfiVf2Z_kChJpcNUchVR_DMdB_dxYXsg2Jjr9S8T0Ye3AQQHbH1L8DIWAQwNb_Dn_lTg=w1440-rw-lo",
    "refs": [
     "https://lh3.googleusercontent.com/DSiI-1rOYVwQPNIGvV8X_60jEcDSXqRrw3_OxZW4FT-nMMiLRLRTQLsHvUkX00JwOerfqtbh1z5fU9iUPmE68lCjQYgap7sl1JDTfkJA75X7Zf-R=w1440-rw-lo",
     "https://lh3.googleusercontent.com/1zU_qIoaX27MgjzgYGMd54tNd2zwuKbmdnYxzOFAlBtASc4PBLR9VVJ9R2CkqW2ibzHcJj11fy8H8G-zy4SdE69Y-D29S_ZZmMdmdBHdKdH1D8EoDw=w1440-rw-lo",
     "https://lh3.googleusercontent.com/4IwB3r5AstY66THUs_OVz2zdmBm5fZchXxw4CHFSFqESa86vMURF9Ozp8xHe9eAQlY5q3R7p29QQTklOcEwpEyubs8AFHG1rOc_GqxjtfOjeaPO9kQ=w1440-rw-lo",
     "https://lh3.googleusercontent.com/qLeUiXjQszGjbZyehkCMZD1eYTH8q1HqS7OOBTSR_alizyOlNeezhExzA1dDE_DsIGUo5uAOmIWgGSOPNF3IoWUwPSfozEysFkJ77sHnMFNNfMRj=w1440-rw-lo",
     "https://lh3.googleusercontent.com/ARW3PjkgIj-2uhrU916ZTwOBFpk0rCIL-h7cFiPJ6FsBBg4oOq3sLQv84J2VldU_4HYbytzCkXW3pnpX8YTSkWzwl3fS5nyWGtLUvdwXZsHwk90qvpU=w1440-rw-lo",
     "https://lh3.googleusercontent.com/pnRWx34nDz6YvoTwgPnberWFbynqMngmqytWy7Xmmvoetwpjbx5_gHCZLKqX9QaS_2s2XYWF1xVQ9n2jhD1RDLR48UgI7gd5LfL00MyOEHUOHck89tA=w1440-rw-lo",
     "https://lh3.googleusercontent.com/GWoGB6gLOaxAC5LIQtvwc83xsQMfnK2XT-rmP4lj9SHEBwCG6dP8t1IJdQajoueQ39-2ViWXiv8WO2qIaJFTSnu6-m3FHK9FYCHpc6sH31_mmgst2Q=w1440-rw-lo",
     "https://lh3.googleusercontent.com/UYk2UlEEvsPfhHqTLTqMnbJiTAY28Y0gkh-sUO6IBOrCNkKYqp-TOi8trFg_7hiRNFrsvEbDGAjZ4ax70ncAtx2sXCqvdmVo9ZsZ1y0jEskkaIUyFg=w1440-rw-lo",
     "https://lh3.googleusercontent.com/5FCpK-yA3rUQ1NmVs-b4D7hyi4orO-EQWNy1fab44R5I_0WrKsp7LjAGVMnYlY5AVzBbrzen0AbNHWzK6bx579GFqmmkeNbMyhi8nM38m_tu39O7pg=w1440-rw-lo",
     "https://lh3.googleusercontent.com/m4q4-PuDD9QJFB3WWC5gZJ5gtrrjRUsBmdNoA466hJY5NuSnCU4vr7p1ADoIKWBPBHzemXr-q66BNdDVmW8Q4Cw90w439YotwAeIvFWqh8iytAGApw=w1440-rw-lo"
    ]
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "光線與質感",
  "note": "放大看細部。花瓣薄透的邊緣、羽冠的細絲與鱗片的反光，需要不同的材質表現。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "仙人掌花",
    "url": "https://lh3.googleusercontent.com/KKyq452thIy-rRtXgMZTdYQ2rDe4XO3dmg6ovhJJ0Cy3nJFupQWkaDi_vD5gsDpdNFJX1mIX80q7FZcu2u7LQKHBiq2tduxyEjZgVcqLrwP8YokA=w1440-rw-lo"
   },
   {
    "label": "鳶尾花",
    "url": "https://lh3.googleusercontent.com/nLZR8yRhTIojIPrblqPF_6k4iZ_YNjH7WgNs07a4-3bHD_LOz6is3_6_CMoTdBSi4fYgDY1JqAwPkoStgW7rKeoqbY0czEHiQX7lZ0dGzAD1b78rLQ=w1440-rw-lo"
   },
   {
    "label": "騰空的滑雪板手",
    "url": "https://lh3.googleusercontent.com/oarEaQ261Jy1RBf9ku3KuI55Cs8NOmV04ld1EfabmrI_NPh2Qv4Dz8hIMvcQC7OMNqn6IRdRFvFqwI7h6EBcAcYxy7lN1fbCGLHaeLFN-PBJ2BrQ=w1440-rw-lo"
   },
   {
    "label": "鳳頭鸚鵡",
    "url": "https://lh3.googleusercontent.com/Wy-fOukXLcSWRgWmwM2AXVNWFndvNuWsYdf9Wrv97NJQAdT3foeCdzCNGo3-KRSWuX3y2o8Dc1w6eb7lV9WS2UvUjPrDICkbOVSoDIK4BmbYaVh6GA=w1440-rw-lo"
   },
   {
    "label": "變色龍",
    "url": "https://lh3.googleusercontent.com/RUxd7iFnxv1ZAv2LJW16bY5AYfDtO3h3TTlVZZPmmD-VGkrM-75Nq-xkCQdUmntlMjsiM_VfHDkOrgVxbsR9t_HvETlblwlr_7ZiRmfSwWsI2zc9nS8=w1440-rw-lo"
   },
   {
    "label": "玻璃後的舞者",
    "url": "https://lh3.googleusercontent.com/PMO_gRfh0GGcaYsPLYD_mRmGbcNMcgcGJEmunJjf4RxskJ5qpDJBOL5ktDrArDCSoGITQQUPzmlJxfkP-Odmk2bkvMjhE7dRYp3gswzgDjOKl8xCXbM=w1440-rw-lo"
   },
   {
    "label": "粉紅樹冠",
    "url": "https://lh3.googleusercontent.com/9JrNnPbXry5U72nhEcHMnFp4MLOaH7N1M-CSpsfnpSwnsApSJjQ15eYa8dXWtGOLsgOWky9ti1XQESo7o8pg908TJmuUAQvXT8sbvdNVH5HKK5Xt=w1440-rw-lo"
   },
   {
    "label": "紅色背景前的雙鳥",
    "url": "https://lh3.googleusercontent.com/5dc7PDi1wdhvezNYqv-sTX1rbpmr0bRB3OlJmp-RD10y6hJ2WGujXLDTA9ySTFPVFb4-KrCdDCLMPPbR0yKsYGq9Edj1Cd_VjXZqK3ie3FNG17rN6Q=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "畫面中的文字",
  "note": "從大標題看到最小的標籤，檢查字形、拼字和排列。曲面上的字還要跟著包裝透視。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "設計書刊",
    "url": "https://lh3.googleusercontent.com/kgIlU7bQuXFiWIuSiTJG0f57ZqiiDlxfcmEGQWQ7DBl4M2HdtRkwVq1uv9t3GwHFnF6HXPk3TBEelmS61_Crk9Q0ira3mbQ3HqO2qxpwy5CYPgabeg=w1440-rw-lo"
   },
   {
    "label": "立體字",
    "url": "https://lh3.googleusercontent.com/vkKvsCltyNV98ejeiEZZ16UPhMmiROfMmTauzJexSwAft9jLFK8wBYbVAC9VxVWXa5hvMoh03xp4irYHa_9O_xsiVRa2ybA8nJ7zmpLxegwHjpsX8Q=w1440-rw-lo"
   },
   {
    "label": "沙丁魚罐頭",
    "url": "https://lh3.googleusercontent.com/1DqzU_wdSdP_-Jx7Gx8Wgs2rHLhcCTIjKtxc-6ja5X8RgUah6ocRzrgbEG6bi08x3LZG2yzV2eE6PBlWyOJH6i6eDnD-oPFTH6ZZ9zl5jiO0hxTR5g=w1440-rw-lo"
   },
   {
    "label": "香料罐",
    "url": "https://lh3.googleusercontent.com/gzErA0LUferjW2xOwUxtSdRmDHHgL1NkcXm8oIF481rAjaGEj9nb6Ie5zXH7bWf-zvPvvxKGToqErA8McEoNbdma-Cn-fsBMVEQCl-uNe_bTEDFRX1Y=w1440-rw-lo"
   },
   {
    "label": "葡萄牙麵包店招牌",
    "url": "https://lh3.googleusercontent.com/tWVJdgQKPRyDpkaU9TcRuhT3KQkwU0efRL-HymZqU-F5F0DF6yYOKWlrPywZXmMiCFikI_LgAI2AORwFDfv5T2FIX9pmNWVttxDORDq2-rLMKBIvYtY=w1440-rw-lo"
   },
   {
    "label": "幾何卡片",
    "url": "https://lh3.googleusercontent.com/OEW52K7keRzRQJP0AF6Kme5qFmiL0uDb1OYkOI2-KuNOozyLbevfjWG1cXGUecB_RsGDCc0aH_xpSz_czJhNHHYv7D8d77GLJ42t_iPTnotSeRpb9A=w1440-rw-lo"
   },
   {
    "label": "保養品包裝",
    "url": "https://lh3.googleusercontent.com/-rh63yIxYHuAzTQUDRuB8Xs65tNPf0Jaj7GqK6HU5PawrDCsSgaZVnFhxgtF2IVFrjm_vCZdVrU39N4i_DudqaRDnMlETiKeRvX9OoAWS6D392uw-w=w1440-rw-lo"
   },
   {
    "label": "航太建築書刊",
    "url": "https://lh3.googleusercontent.com/FvIYpElltd-ojIrQ46SzJK8Hbvwz0sg5ulMeWsESj36rjryM-ExAyLU43aa_5JX6NX8JIjwPbWE0VcXMojjmxT9A5D2n9wwaiaO8iiAINyTxlble=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "解析度比較",
  "note": "官網列出 2K、4K、8K 輸出。拖動分隔線，比較同一構圖的羽毛紋理與魚群細節。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "孔雀羽毛",
    "url": "https://lh3.googleusercontent.com/jnFbh-nKiCPLCYM1r-OAjsBHdAOHJ9Pi-0uAsw5QaJvYgc0xFcSgvKqdfsD-jde7iiQIL1aXpxEk8GIgwLlQ9RKd0A-pIVG3A86ZRyWVnQSrJnUwPg=w1440-rw-lo",
    "compare": "https://lh3.googleusercontent.com/81AgheIsApYKvD9rGVKkhXf0ljfex4r5spNPGwTa-GRfLTTph70Bb-cvBS5HUq6DmpHvOrZ_7911Q5uL5Fm7xTMmR_DLPlCvFE5zvAOSdgHyGAPsYQ=w1440-rw-lo"
   },
   {
    "label": "水下魚群",
    "url": "https://lh3.googleusercontent.com/pYQbguL3wFFQcDWyJ5jSNNEOpti5HVn2WRSEw3REc2uU_mJa7ihfPy9UfZM2cWx08g0_Bqgfx560X1ZxHgNtf7i7pADuz-jpDdpAyCt-qvoisepV=w1440-rw-lo",
    "compare": "https://lh3.googleusercontent.com/5VyJQ6oJX4X05-1HxqYSJvRXdwF0ahJ8l4L-eX6xTUBjCCUgFaqHeVjiSIXQdl7I7gKos2lJVjnaAoVVL7V8bm0nv6dUtRHFwKlvM9EWNxYFee480w=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "生成能力",
  "title": "重新構圖",
  "note": "觀察同一主體放進多種比例時，邊緣增加了什麼，以及視覺重心有沒有改變。",
  "anchor": "capabilities",
  "media": [
   {
    "label": "黃色小鴨",
    "url": "https://lh3.googleusercontent.com/uR-MOkI_84inejvjIVsKuZf1_CUT-penwp8F1Cx9s3QVABnWVZ-shaJ1CBJL0NCxdC7N2PX_hG1G-ImOQO8PaGpIcQRfsXR7NkgNBN1-uEy3woz4fA=w1440-rw-lo"
   },
   {
    "label": "刺繡背心",
    "url": "https://lh3.googleusercontent.com/GoF0bJ72hLAAqmHdRKaTtpzcERlFC00STc08zDtp3Q782VRwX5riJu0yf1sPCzriupZzKN5eiG357VX2t0CdOQgT-8paiGBSqC0S72UDRrmPRd3GyQ=w1440-rw-lo"
   },
   {
    "label": "三色花瓶",
    "url": "https://lh3.googleusercontent.com/JsMLRdzilrnkHqOtk6H1rdLoySZokkWU9KMHLjsFiD4i2GwEROH7LwKRHdr5_tnfzrnP3ILZ7ys91hpp0V01WUhCpP_-UWvuWrzbwSRBm-_W72iUDuw=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "建築預覽",
  "note": "從量體草圖走到實景，觀察立面與樓層如何分開修改。",
  "anchor": "workflows",
  "media": [
   {
    "label": "建築預覽",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/Ld8ttKn543xKVWHD/rt-wm__nano-banana__in-action__architecture__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/IapLvvacG9u2eXUJMQPhzxORiJPPYQNlI_gAp4x1IHjIinLfqvauxsEpKLYToQTy09CFIYk0YHjlw9Gv6DDWe1m6wtDkFlTI73roC2GRmKuQSwn4=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "遊戲美術",
  "note": "把同一風格的遊戲素材排進格線，再看它們如何進入可玩的場景。",
  "anchor": "workflows",
  "media": [
   {
    "label": "遊戲美術",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/Oyk26p27m65BT81y/rt-wm__nano-banana__in-action__gaming__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/Nau4hclw0tsrEd8E5n_AWPTrbQPPpHILXgbfE9GDsUr8BILAzJc0i037ldORH6b34q9VC8IF9NPZE7kPN5QV05vXEdYCl_NszyiimNDAblQmanoZHw=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "服裝換搭",
  "note": "從服裝草圖產生穿搭照，再拆出每一件衣服重新組合。",
  "anchor": "workflows",
  "media": [
   {
    "label": "服裝換搭",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/HNoSagGYZ0nYxZSu/rt-wm__nano-banana__in-action__dress__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/wg_5yLaf9equS-nzOAZz8IKMg_O-GbSa8JJofH8dqbreGsGkk6bYpQI3GmuRN1UftDGrOwau8_LxZ3HQcRJXiSpu1NwhKiYdSb7zF8EYwRM4e_D9qA=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "地景材質",
  "note": "把色塊當作地圖，觀察樹、房子和地表紋理是否回到指定位置。",
  "anchor": "workflows",
  "media": [
   {
    "label": "地景材質",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/DRve9iPObCFjRF6i/rt-wm__nano-banana__in-action__environment__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/MqVjxmssE6CPnRdvMd2qqXrah7o_FKcbGzFsdrNnUyg6-IFpkkp4Ww4FrUPx5GmSUXgCR_S5-wrNQvyxiZRNh7LxJ-QXR0HQHU7BuM6Ju6Ey-8fS=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "跑動的動畫轉盤",
  "note": "把連續姿勢排成影格，循環播放時就能看出動物的步態。",
  "anchor": "workflows",
  "media": [
   {
    "label": "跑動的動畫轉盤",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/LoTypzzYwZE4Vjxp/rt-wm__nano-banana__in-action__zoetrope__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/peLqEb3RMP2D3E21Kc7pUPziu8gG8N-x3lmboeSVv3WVJWxevqRd5SsU1CRWK9yAKqthDOD11y6g4xdcM9N8k6G9NwNSxHc_9xbhzi8V_gButGVrkw=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "透明貼紙",
  "note": "觀察貼紙外緣的透明背景，以及文字和配色在縮小後是否仍清楚。",
  "anchor": "workflows",
  "media": [
   {
    "label": "透明貼紙",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/eIJBg23CkD80EdED/rt-wm__nano-banana__in-action__sticker__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/6W0Dzm0q01s05YlozjA41iXl_x7AQF-kis1PmkXdSezhllI-PppWUDsWT8MA1t9dgazdEa8nYq2Nm66JeWv0biTGOFZ8xXnNO27fINwXCyCX9aYIww=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作流程",
  "title": "紙模型展開圖",
  "note": "從立體外形回推平面的裁切與摺線，看看零件如何拼回成品。",
  "anchor": "workflows",
  "media": [
   {
    "label": "紙模型展開圖",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/s-QdWG2timmRyWBS/rt-wm__nano-banana__in-action__paper-toy__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/rST3Tx33vF_wPpgWcXizBP3LOYtL7gEUeNTDx5zlJzjRk6mE6B-G5m1Pckg0jhcbv1mqV8BBoQonWId3gZ0mzrWrxUN8BKTLNi1SrtyQMcYyp9Rw=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作者作品",
  "title": "Found Type",
  "note": "@ariane.gif 從雨傘、磚牆和滴落的油漆等日常細節，發展出可換色、可安裝的整套字母。",
  "anchor": "creator-demos",
  "media": [
   {
    "label": "Found Type",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/ig60C91oR0iNsNFc/rt-wm__nano-banana__creator__found-type__16-9__261207.webm",
    "poster": "https://lh3.googleusercontent.com/p2BmAy-k9vKYpRnmjOyR2ClkGEmqCbWHzhHP_pgvF5NJJf1LOTaY4Z2uhhqlm9yrzfeMAZE90qO_b_0xpnoX4aWEEv1ymSxrhlbV6ePABWX0uzL8=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作者作品",
  "title": "蔬果季節轉盤",
  "note": "@designmoresteph 從手繪圖出發，讓 115 種蔬果維持一致風格。轉動可列印的紙輪，就能按月份查看當季作物。",
  "anchor": "creator-demos",
  "media": [
   {
    "label": "蔬果季節轉盤",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/B4mA0VTX5nHXom25/rt-wm__nano-banana__creator__fruit-veg__16-9__261207.webm",
    "poster": "https://lh3.googleusercontent.com/MjtJYRkbeCKQ6nR-4HfFOCzisn3Ko4oTR85xQDnqju8MdM-NMgcDmuHH_g9s861R0OlTo-r6Gh4thf1UKmchWv5klXle5-qBy_ATsM2JKYo91dcmrg=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作者作品",
  "title": "迷你分身夾娃娃機",
  "note": "@design4me__ 把頭髮、衣服和配件分層，讓玩家搭配自己的娃娃，再用夾到的膠囊解鎖場景。",
  "anchor": "creator-demos",
  "media": [
   {
    "label": "迷你分身夾娃娃機",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/FqeSszXUnGIbqsi6/rt-wm__nano-banana__creator__claw-machine__16-9__261208.webm",
    "poster": "https://lh3.googleusercontent.com/gFfZ9MkCW_Fpc51PKEkeAJ8kQQObxQcPx34W_d-_TByR8kXpqZ9DwzEiA-OAZStY36qeaTYsJX1qWrrlMga8Ru3-SP3NJPCw13RcwhYsinAQbb5K=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "創作者作品",
  "title": "人與自然博物館",
  "note": "@uxgoodies 將鉛筆草圖發展成可探索的博物館，用三個展區呈現設計師的生活、藝術與想法。",
  "anchor": "creator-demos",
  "media": [
   {
    "label": "人與自然博物館",
    "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/UZH4bcT1-YCX-B12/rt-wm__nano-banana__creator__museum__16-9__261207.webm",
    "poster": "https://lh3.googleusercontent.com/YjSImTAGfS5Ls447N8LQJX3cvmHsfjjs2CsG9X4rsjT0hwbJmLNDjrL-yQ2pOOeZ8IVM2rGSwPIT0v4o1geAuqS5CY3yi0dR45Qs_zdA0DzW0HLn=w1440-rw-lo"
   }
  ]
 },
 {
  "group": "評測與使用",
  "title": "怎麼讀官方評測",
  "note": "先選文字生圖或影像編輯，再看比較的任務。精準編輯分數中，Nano Banana 3（Thinking）為 0.824，Nano Banana 2.1（Thinking）為 0.701，GPT-Image-2.5 Sunburst 為 0.794。這些數字對應官網列出的測試條件。",
  "anchor": "evaluations",
  "media": [
   {
    "label": "生圖：設計與控制",
    "url": "https://lh3.googleusercontent.com/j2rYEsFAYVS8JzNb9T4JtQlcltlidtiFx550ll-4fr3SuAUHydw3cX9HjA8XDvnpHb6jonLAiOhOaz_Aelp8dW52gUAOx3BUzs07mvzHFoFBeqBOyw=w1440"
   },
   {
    "label": "生圖：知識與文字",
    "url": "https://lh3.googleusercontent.com/zyLiVTIlOisvKgtpzPPjOFcIPS44AWXWG_Hor6dj8huLFE77e168d7CEzCO4CTTmrgj6k37ZL9Ku5dWBy3Y7mnkxfnB9asq6AExp9bnkz4E1Eqqp=w1440"
   },
   {
    "label": "編輯：一致性與分層",
    "url": "https://lh3.googleusercontent.com/yGxMrWkip_9rzYk0bUN-h3eO8pIjnyYaOOBkQ5zvAgAeUO4awUd2U4FyiOd9tQ1PnQmOWhcVfkM67zxXXbv5jwbhOJGgefHPYRa3Dn5_TjEJ697MGw=w1440"
   },
   {
    "label": "編輯：精準修改",
    "url": "https://lh3.googleusercontent.com/rt1Y09SEQvMFgvyohcNuFZ4y1eXVeisrDf9ib3xdW4k6Ml92L3X6VSa95OBuwb4ZpacU-R7hrGdsuaGC8Byvldkc5Kgr7KYpJDsPUGT-7IEDIJXNhg=w1440"
   }
  ]
 },
 {
  "group": "評測與使用",
  "title": "創意工具怎麼用它",
  "note": "Adobe、Artlist、Astrocade、Comfy、Figma、Flora AI、Klipy、Magnific（Freepik）、Picsart 與 Pixelcut 提供了使用觀察。例子包括 Figma 的跨視角攝影企劃、Klipy 的透明貼紙，以及 Pixelcut 的商品包裝圖。",
  "anchor": "partners",
  "media": []
 },
 {
  "group": "評測與使用",
  "title": "辨識 AI 影像",
  "note": "Google 表示，模型訓練與評測涵蓋資料過濾、標註、紅隊測試、兒少安全與不同群體在生成內容中的呈現。生成的圖像帶有肉眼不可見的 SynthID 浮水印，可用來辨識 AI 生成或編輯的影像。",
  "anchor": "safety",
  "media": []
 },
 {
  "group": "評測與使用",
  "title": "自己動手試",
  "note": "打開 Gemini，挑一張自己的照片，只指定一處修改，例如「把桌上的杯子改成深藍色」。對照前後兩張圖，看看杯子的陰影、旁邊的物件和原本的構圖。",
  "anchor": "try-nano-banana-3",
  "media": [
   {
    "label": "官方結尾示例",
    "url": "https://lh3.googleusercontent.com/wgJxE55gCFvkpAbR-NM6eTTSihxtcY3NACgq9hWBnNhhaZDhx36BmW5Tt-UGFTqkKKuzpGpRvye9LynFgXLBhiD1pQg2rEK91DpPY-j_HMjCLj0=w1440-h810-n-nu"
   }
  ],
  "links": [
   [
    "Gemini",
    "https://gemini.google.com/app?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Google Search",
    "https://www.google.com/webhp?utm_medium=referral&utm_campaign=gdm&utm_content=&atvm=2"
   ],
   [
    "Google Flow",
    "https://flow.google/?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Gemini Notebook",
    "https://notebooklm.google/?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Google Pics",
    "https://docs.google.com/images/create?usp=gdm"
   ],
   [
    "Google Antigravity",
    "https://antigravity.google/?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Gemini API",
    "https://ai.google.dev/gemini-api/docs/models?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Google AI Studio",
    "https://aistudio.google.com/prompts/new_chat?model=gemini-nano-banana-3&utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content="
   ],
   [
    "Gemini for business",
    "https://gemini.google/business?utm_source=deepmind.google&utm_medium=referral&utm_campaign=gdm&utm_content=nav"
   ]
  ]
 }
];