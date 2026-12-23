/* たなログ — 日本語・英語の切り替え（Cookieなし、localStorageだけ）。PlamoRoom のページと同じ作り。make.py で作る */
(function () {
  var SITE_CONFIG = {
  "appStoreUrl": "https://apps.apple.com/app/id6850538726",
  "contactFormUrl": "https://forms.gle/aUvyaiRtX9xH6oQMA"
};
  var SUPPORTED = ["ja", "en"];
  var STORAGE_KEY = "tanalog_lang";
  var T = {
  "ja": {
    "title_home": "たなログ – 棚の中身が、ひと目でわかる。",
    "title_support": "サポート – たなログ",
    "title_privacy": "プライバシーポリシー – たなログ",
    "brand": "たなログ",
    "nav_home": "ホーム",
    "nav_support": "サポート",
    "nav_privacy": "プライバシーポリシー",
    "hero_title": "棚の中身が、\nひと目でわかる。",
    "hero_desc": "倉庫やお店の在庫を、iPhoneとiPadでかんたんに管理できるアプリです。入庫・出庫はカメラでさっと記録。どの棚に何があるかも、すぐに分かります。",
    "badge_price": "無料（広告あり）",
    "badge_noacct": "アカウント登録不要",
    "badge_os": "iOS 26以降・iPad対応",
    "cta_soon": "App Storeで近日公開",
    "cta_live": "App Storeからダウンロード",
    "qr_label": "iPhoneで読み取る",
    "qr_alt": "たなログのApp StoreページのQRコード",
    "f1_title": "入庫・出庫は、カメラでさっと",
    "f1_body": "バーコードやQRコードを映して、数を決めるだけ。バーコードがない品物も、カメラに映すと写真と文字から候補を出します。記録は履歴にまとめて残ります。",
    "f2_title": "保管マップで、場所が分かる",
    "f2_body": "棚ごとに品物を並べて、どこに何があるかをひと目で確かめられます。棚の写真や絵をカードにして、めくって中身を見られます。",
    "f3_title": "少ない・期限が近いを、お知らせ",
    "f3_body": "在庫が少なくなった品物や、期限が近い品物をホームに出します。何個から知らせるか、何日前から知らせるかも選べて、通知でも受け取れます。",
    "f4_title": "iCloudで同期、控えも安心",
    "f4_body": "同じApple Accountの端末どうしで、同じ内容を使えます。毎日の控え（バックアップ）を自動で取り、在庫の一覧や履歴はCSVで書き出せます。",
    "spec_os_label": "対応機種",
    "spec_os_val": "iPhone・iPad（iOS 26以降）",
    "spec_price_label": "料金",
    "spec_price_val": "無料でお使いいただけます。画面の下に広告が出ます。「広告を非表示」（買い切りのアプリ内課金）で、広告をずっと消せます。",
    "spec_priv_label": "プライバシー",
    "spec_priv_val": "アカウント登録は不要。データは端末と、あなたのiCloudだけに保存されます。",
    "spec_lang_label": "言語",
    "spec_lang_val": "日本語・英語",
    "bottom_title": "在庫の管理を、もっと楽に。",
    "bottom_desc": "入れる・出す・確かめるを、ひとつのアプリで。",
    "footer_lang_label": "アプリの言語",
    "footer_lang_val": "日本語・英語",
    "footer_apps": "風雷神のほかのアプリ",
    "footer_copy": "© 2026 Furaijin",
    "legal": "Apple、iPhone、iPadは、米国およびその他の国で登録されたApple Inc.の商標です。",
    "sup_title": "サポート",
    "sup_lead": "ご質問、不具合のご報告、ご意見は、下のフォームからお寄せください。",
    "sup_contact_desc": "お問い合わせはGoogleフォームで受け付けています。返信が必要な方は、メールアドレスをご記入ください。",
    "sup_contact_btn": "お問い合わせフォームを開く",
    "sup_contact_note": "お返事まで2〜3日ほどいただくことがあります。",
    "sup_contact_soon": "お問い合わせフォームは準備中です",
    "sup_faq_title": "よくある質問",
    "faq1_q": "無料で使えますか？",
    "faq1_a": "はい、すべての機能を無料で使えます。画面の下に広告が出ます（入出庫の画面には出ません）。",
    "faq2_q": "広告を消すには？",
    "faq2_a": "設定の「広告を非表示」から購入できます。一度買えばずっと広告なしで使えます（月額なし）。",
    "faq3_q": "機種変更したら？",
    "faq3_a": "同じApple Accountで、設定の「購入を復元」を押してください。品物のデータは、設定の「iCloudで同期」か、控えのファイルで新しい端末へ移せます。",
    "faq4_q": "登録したデータはどこに保存されますか？",
    "faq4_a": "端末の中と、「iCloudで同期」をオンにした場合はあなたのiCloudです。開発者のサーバーには送られません。",
    "faq5_q": "2台で同じ内容を使えますか？",
    "faq5_a": "同じApple AccountでiCloudにサインインし、両方の設定で「iCloudで同期」をオンにしてください。",
    "sup_os_title": "対応OS",
    "sup_os_body": "iPhone・iPad：iOS 26以降。アプリの表示は日本語と英語です。",
    "pp_title": "プライバシーポリシー",
    "pp_date": "制定日：2026年12月22日",
    "pp_intro": "本ポリシーは、iOSアプリ「たなログ」（以下「本アプリ」）における利用者情報の取り扱いを説明するものです。",
    "pp1_h": "1. 開発者が収集する情報",
    "pp1_p": "本アプリの開発者は、本アプリを通じて氏名・メールアドレス・位置情報・連絡先などの個人情報を収集しません。本アプリはアカウント登録不要です。通信は、広告の表示や購入、iCloudでの同期（オンにしたときだけ）のときに行われます。",
    "pp2_h": "2. 端末とiCloudに保存される情報",
    "pp2_l1": "登録した品物、写真、数、期限、入出庫の履歴、棚、設定は、端末の中に保存され、開発者へ送信されません。",
    "pp2_l2": "設定の「iCloudで同期」をオンにすると、これらのデータはあなたのApple AccountのiCloud（Appleのサービス）にも保存され、同じApple Accountのほかの端末と同期します。開発者はその内容を見ることができません。",
    "pp2_l3": "毎日の控え（バックアップ）は端末の中に作られます。控えやCSVのファイルを書き出したときは、あなたが選んだ保存先（「ファイル」アプリやAirDropなど）にだけ保存されます。",
    "pp3_h": "3. カメラ・写真・通知",
    "pp3_l1": "カメラは、バーコード・QRコードの読み取りと、品物や棚の写真を撮るときだけ使います。",
    "pp3_l2": "カメラで品物を探す機能（写真の見比べと文字の読み取り）と、写真の切り抜きは、端末の中で行い、画像を外部へ送りません。",
    "pp3_l3": "写真ライブラリから選んだ写真は、品物や背景の画像として本アプリの中にだけ保存します。",
    "pp3_l4": "在庫が少ない品物や期限が近い品物のお知らせは、端末の中で作る通知です。通知の内容を外部へ送りません。",
    "pp4_h": "4. 広告（Google AdMob）",
    "pp4_p": "本アプリは Google LLC の広告配信サービス「Google AdMob」を利用し、ホームや在庫などの画面の下の帯に広告を表示することがあります（入出庫の画面には表示しません）。AdMob は広告の配信・効果測定・不正防止のため、次のような情報を収集する場合があります。",
    "pp4_l1": "広告識別子（IDFA。下記の許可がある場合のみ）",
    "pp4_l2": "IPアドレスから推定されるおおよその地域、端末の種類・OSバージョン",
    "pp4_l3": "広告の表示・タップなどの操作情報、診断情報",
    "pp4_p2": "これらの情報は Google のポリシーに従って取り扱われ、開発者が個人を特定できる形で受け取ることはありません。",
    "pp4_link": "Google のパートナー サイトやアプリでのデータ使用",
    "pp5_h": "5. トラッキングの許可（App Tracking Transparency）",
    "pp5_p": "本アプリは、あなたに合った広告を表示するため、iOSの「トラッキングの許可」を求めることがあります。許可しない場合も、本アプリの機能はすべて使えます。設定は「設定」アプリ ＞ プライバシーとセキュリティ ＞ トラッキング からいつでも変えられます。",
    "pp6_h": "6. 欧州（EEA）・英国・スイスの利用者の同意",
    "pp6_p": "欧州経済領域（EEA）、英国、スイスの利用者には、Google のユーザー メッセージング プラットフォーム（UMP）を通じて、広告のためのデータ利用への同意を確認します。同意の内容は、本アプリの設定の「広告のプライバシー設定」からいつでも変えられます。",
    "pp7_h": "7. アプリ内課金",
    "pp7_p": "「広告を非表示」の購入と復元は、Apple の App Store を通じて行われます。支払い情報は Apple が処理し、開発者がクレジットカード情報などを受け取ることはありません。購入状況の確認は端末の中で行います。",
    "pp8_h": "8. 子どもの利用",
    "pp8_p": "本アプリは、13歳未満の子どもから意図的に個人情報を収集しません。",
    "pp9_h": "9. 本ポリシーの変更",
    "pp9_p": "本ポリシーは必要に応じて改定することがあります。改定後の内容は、本ページに掲載した時点で有効となります。",
    "pp10_h": "10. お問い合わせ",
    "pp10_p": "本ポリシーに関するお問い合わせは、サポートページのお問い合わせフォームからお寄せください。フォームでは、お問い合わせの種類と内容、任意で機種とiOSのバージョン、返信用のメールアドレスをお聞きします。フォームは Google のサービス（Googleフォーム）で、いただいた内容は返信と不具合の対応にだけ使います。",
    "pp10_link": "サポートへ"
  },
  "en": {
    "title_home": "TanaLog – See what's on your shelves at a glance.",
    "title_support": "Support – TanaLog",
    "title_privacy": "Privacy Policy – TanaLog",
    "brand": "TanaLog",
    "nav_home": "Home",
    "nav_support": "Support",
    "nav_privacy": "Privacy Policy",
    "hero_title": "See what's on your shelves,\nat a glance.",
    "hero_desc": "A simple app to manage stock in your storeroom or shop, on iPhone and iPad. Record stock in and out quickly with the camera, and see right away which shelf holds what.",
    "badge_price": "Free (with ads)",
    "badge_noacct": "No account needed",
    "badge_os": "iOS 26 or later · iPad",
    "cta_soon": "Coming soon to the App Store",
    "cta_live": "Download on the App Store",
    "qr_label": "Scan with iPhone",
    "qr_alt": "QR code for TanaLog on the App Store",
    "f1_title": "Stock in and out with the camera",
    "f1_body": "Scan a barcode or QR code and choose the quantity. For items without a barcode, the camera suggests matches from photos and text. Every change is kept in the history.",
    "f2_title": "See where things are",
    "f2_body": "The Storage Map groups items by shelf, so you can see where everything is at a glance. Each shelf is a card with a photo or picture that you can flip to see what's inside.",
    "f3_title": "Alerts for low stock and expiry",
    "f3_body": "Items running low or close to expiry appear on Home. Choose when to be alerted, and get notifications too.",
    "f4_title": "iCloud sync and backups",
    "f4_body": "Use the same data on devices with the same Apple Account. Backups are made automatically every day, and you can export your inventory and history as CSV.",
    "spec_os_label": "Devices",
    "spec_os_val": "iPhone and iPad (iOS 26 or later)",
    "spec_price_label": "Price",
    "spec_price_val": "Free to use, with ads at the bottom of the screen. “Remove Ads” (a one-time in-app purchase) removes them for good.",
    "spec_priv_label": "Privacy",
    "spec_priv_val": "No account needed. Your data is stored only on your device and in your own iCloud.",
    "spec_lang_label": "Languages",
    "spec_lang_val": "Japanese, English",
    "bottom_title": "Make stock keeping easier.",
    "bottom_desc": "Stock in, stock out and checking, all in one app.",
    "footer_lang_label": "App languages",
    "footer_lang_val": "Japanese, English",
    "footer_apps": "More apps by Furaijin",
    "footer_copy": "© 2026 Furaijin",
    "legal": "Apple, iPhone and iPad are trademarks of Apple Inc., registered in the U.S. and other countries.",
    "sup_title": "Support",
    "sup_lead": "For questions, bug reports or feedback, please use the form below.",
    "sup_contact_desc": "We accept inquiries through Google Forms. If you would like a reply, please enter your email address.",
    "sup_contact_btn": "Open the contact form",
    "sup_contact_note": "It may take 2–3 days for us to reply.",
    "sup_contact_soon": "The contact form is coming soon",
    "sup_faq_title": "FAQ",
    "faq1_q": "Is it free?",
    "faq1_a": "Yes, every feature is free. Ads appear at the bottom of the screen (not on the In/Out screen).",
    "faq2_q": "How do I remove ads?",
    "faq2_a": "Tap “Remove Ads” in Settings. It is a one-time purchase, so ads stay off for good (no subscription).",
    "faq3_q": "New device?",
    "faq3_a": "Sign in with the same Apple Account and tap “Restore Purchases” in Settings. Move your items with “Sync with iCloud” in Settings or with a backup file.",
    "faq4_q": "Where is my data stored?",
    "faq4_a": "On your device, and in your own iCloud if you turn on “Sync with iCloud”. It is never sent to the developer's servers.",
    "faq5_q": "Can I use it on two devices?",
    "faq5_a": "Sign in to iCloud with the same Apple Account and turn on “Sync with iCloud” in Settings on both devices.",
    "sup_os_title": "Requirements",
    "sup_os_body": "iPhone and iPad: iOS 26 or later. The app is available in Japanese and English.",
    "pp_title": "Privacy Policy",
    "pp_date": "Effective date: December 22, 2026",
    "pp_intro": "This policy explains how the iOS app “TanaLog” (the “App”) handles user information.",
    "pp1_h": "1. Information the developer collects",
    "pp1_p": "The developer does not collect personal information such as your name, email address, location or contacts through the App. No account is required. The App uses the network to show ads, process purchases and, if you turn it on, sync with iCloud.",
    "pp2_h": "2. Information stored on your device and in iCloud",
    "pp2_l1": "The items you register, their photos, quantities, expiry dates, stock in/out history, shelves and settings are stored on your device and are never sent to the developer.",
    "pp2_l2": "If you turn on “Sync with iCloud” in Settings, this data is also stored in iCloud for your Apple Account (an Apple service) and synced with your other devices that use the same Apple Account. The developer cannot see it.",
    "pp2_l3": "Daily backups are created on your device. When you export a backup or CSV file, it is saved only where you choose (such as the Files app or AirDrop).",
    "pp3_h": "3. Camera, photos and notifications",
    "pp3_l1": "The camera is used only to scan barcodes and QR codes and to take photos of items and shelves.",
    "pp3_l2": "Finding items with the camera (comparing photos and reading text) and cutting out photos are processed on your device; images are not sent anywhere.",
    "pp3_l3": "Photos you choose from your photo library are stored only inside the App, as item or background images.",
    "pp3_l4": "Alerts about low stock and items close to expiry are notifications created on your device. Their contents are not sent anywhere.",
    "pp4_h": "4. Advertising (Google AdMob)",
    "pp4_p": "The App uses Google AdMob, an advertising service provided by Google LLC, and may show ads in a strip at the bottom of screens such as Home and Inventory (never on the In/Out screen). To deliver and measure ads and prevent fraud, AdMob may collect information such as:",
    "pp4_l1": "Advertising identifier (IDFA, only if you allow tracking as described below)",
    "pp4_l2": "Approximate region inferred from your IP address, device model and OS version",
    "pp4_l3": "Ad interactions such as impressions and taps, and diagnostic data",
    "pp4_p2": "This information is handled under Google's policies, and the developer does not receive it in a form that identifies you.",
    "pp4_link": "How Google uses information from sites or apps that use its services",
    "pp5_h": "5. Tracking permission (App Tracking Transparency)",
    "pp5_p": "The App may ask for iOS tracking permission in order to show ads that suit you. If you decline, all features remain available. You can change this at any time in Settings > Privacy & Security > Tracking.",
    "pp6_h": "6. Consent for users in the EEA, UK and Switzerland",
    "pp6_p": "For users in the European Economic Area, the United Kingdom and Switzerland, the App uses Google's User Messaging Platform (UMP) to ask for consent to the use of data for advertising. You can change your choice at any time from “Ad privacy settings” in the App's Settings.",
    "pp7_h": "7. In-app purchase",
    "pp7_p": "The “Remove Ads” purchase and restore are processed through Apple's App Store. Payment information is handled by Apple, and the developer never receives your payment details. Purchase status is verified on your device.",
    "pp8_h": "8. Children",
    "pp8_p": "The App does not knowingly collect personal information from children under 13.",
    "pp9_h": "9. Changes to this policy",
    "pp9_p": "This policy may be updated as needed. Changes take effect when they are posted on this page.",
    "pp10_h": "10. Contact",
    "pp10_p": "For questions about this policy, please use the contact form on the Support page. The form asks for the type and details of your inquiry and, optionally, your device and iOS version and an email address for our reply. The form is a Google service (Google Forms), and we use what you send only to reply and to fix problems.",
    "pp10_link": "Go to Support"
  }
};

  function detectLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && SUPPORTED.indexOf(q) !== -1) return q;
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i] || "").toLowerCase();
      if (c === "ja" || c.indexOf("ja-") === 0) return "ja";
      if (c === "en" || c.indexOf("en-") === 0) return "en";
    }
    return "en";
  }

  function applyLang(lang) {
    var code = SUPPORTED.indexOf(lang) !== -1 ? lang : "en";
    var dict = T[code];
    document.documentElement.lang = code;
    var path = (window.location.pathname || "").toLowerCase();
    document.title = path.indexOf("support") !== -1 ? dict.title_support : path.indexOf("privacy") !== -1 ? dict.title_privacy : dict.title_home;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }

    /* 画面の画像も言語に合わせる（img/home-ja.jpg ⇔ img/home-en.jpg） */
    var shots = document.querySelectorAll("img[data-shot]");
    for (var s = 0; s < shots.length; s++) {
      shots[s].setAttribute("src", "img/" + shots[s].getAttribute("data-shot") + "-" + code + ".jpg");
      shots[s].setAttribute("alt", dict.brand);
    }

    /* App Storeの公式バッジとQRコードも言語に合わせる */
    var badges = document.querySelectorAll("[data-appstore-badge]");
    for (var b = 0; b < badges.length; b++) {
      badges[b].setAttribute("src", "appstore-badge-" + code + ".svg");
      badges[b].setAttribute("alt", dict.cta_live);
    }
    var qrs = document.querySelectorAll("[data-qr]");
    for (var q = 0; q < qrs.length; q++) qrs[q].setAttribute("alt", dict.qr_alt);

    var ctas = document.querySelectorAll("[data-cta]");
    for (var j = 0; j < ctas.length; j++) {
      if (SITE_CONFIG.appStoreUrl) {
        var a = document.createElement("a");
        a.className = "btn-primary"; a.href = SITE_CONFIG.appStoreUrl; a.target = "_blank"; a.rel = "noopener noreferrer";
        a.textContent = dict.cta_live;
        ctas[j].replaceWith(a);
      } else {
        ctas[j].textContent = dict.cta_soon;
      }
    }

    var contacts = document.querySelectorAll("[data-contact-link]");
    for (var k = 0; k < contacts.length; k++) {
      if (SITE_CONFIG.contactFormUrl) {
        contacts[k].setAttribute("href", SITE_CONFIG.contactFormUrl);
      } else {
        contacts[k].removeAttribute("href");
        contacts[k].setAttribute("aria-disabled", "true");
        contacts[k].textContent = dict.sup_contact_soon;
      }
    }

    var select = document.getElementById("langSelect");
    if (select && select.value !== code) select.value = code;
  }

  function init() {
    applyLang(detectLang());
    var select = document.getElementById("langSelect");
    if (select) {
      select.addEventListener("change", function () {
        try { localStorage.setItem(STORAGE_KEY, select.value); } catch (e) {}
        applyLang(select.value);
      });
    }
    var toggle = document.getElementById("menuToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", function () {
        var isOpen = mobileNav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
