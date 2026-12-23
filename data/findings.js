/* Archaeological findings per place, for the "ממצאים" tab.
   Texts are original summaries. "tie" says how a find connects to the chapter; tie.booklet names
   the תנ"ך ישראלי booklet that makes the connection (absent when no booklet was available).
   Most photos load from Wikimedia Commons; keep the author, licence and source of each one,
   because the licences require that credit. Photos with image.booklet come from the booklets
   and are not freely licensed. */
window.FINDINGS = {
  "lachish": [
    {
      "title": "אבני המשקל והמילה \"פים\"",
      "period": "תקופת המלוכה",
      "where": "נמצאו בלכיש, בעיר דוד ובאתרים נוספים",
      "text": "לפני המצאת המטבע שקלו כסף מול אבני משקל. בחפירות נמצאו אבנים של שקל (כ־11.4 גרם), של 40 שקלים, וגם אבנים של כ־7.8 גרם, שני שלישי שקל, שעליהן חרוטה המילה \"פים\".",
      "tie": {
        "book": "שמואל א",
        "chapter": 13,
        "text": "\"וְהָיְתָה הַפְּצִירָה פִים\" (פסוק כא). במשך דורות לא ידעו מהו פים, עד שהאבנים פתרו את החידה: זה המחיר ששילמו ישראל לפלשתים על השחזת כלי. מחיר יקר, שמראה כמה היו תלויים בהם.",
        "booklet": "שמואל א י״ג"
      },
      "debate": "התמונה מציגה אבנים מתקופת המקרא. החוברת אינה מציינת היכן נמצאה כל אחת מהן.",
      "links": [
        {
          "label": "ויקיפדיה: משקולת פים (אנגלית)",
          "url": "https://en.wikipedia.org/wiki/Pim_weight"
        }
      ],
      "image": {
        "src": "data/images/booklet-shmuel-a-13-weights.jpg",
        "alt": "שלוש אבני משקל: פים, שקל וארבעים שקלים",
        "booklet": "שמואל א י״ג",
        "whole": true
      }
    },
    {
      "title": "תבליט לכיש",
      "period": "סביב 700 לפנה\"ס",
      "where": "המוזיאון הבריטי, לונדון",
      "text": "סנחריב מלך אשור הנציח את כיבוש לכיש, בשנת 701 לפנה\"ס, על קירות ארמונו בנינווה. בתבליט נראים המצור, אילי הניגוח והשבויים היוצאים מן העיר. בתל עצמו נמצאה סוללת המצור האשורית.",
      "tie": {
        "book": "מלכים ב",
        "chapter": 18,
        "text": "חזקיהו שולח אל מלך אשור \"לָכִישָׁה\" (פסוק יד), ומשם יוצא רבשקה לירושלים. התבליט מראה את אותו מצור מן הצד האשורי."
      },
      "links": [
        {
          "label": "ויקיפדיה: תבליט לכיש",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%91%D7%9C%D7%99%D7%98_%D7%9C%D7%9B%D7%99%D7%A9"
        },
        {
          "label": "המוזיאון הבריטי (אנגלית)",
          "url": "https://www.britishmuseum.org/collection/image/325186001"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lachish_Relief%2C_British_Museum.jpg/960px-Lachish_Relief%2C_British_Museum.jpg",
        "alt": "תבליט אבן אשורי: שבויים מלכיש מובאים לפני סנחריב",
        "author": "Mike Peel",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Lachish_Relief%2C_British_Museum.jpg"
      }
    },
    {
      "title": "שער העיר והחדר שבתוכו",
      "period": "המאה ה־8 לפנה\"ס",
      "where": "גן לאומי תל לכיש",
      "text": "באחד מחדרי השער נמצא מזבח שקרנותיו נשברו, ובחדר הפנימי הוצב מושב של בית שימוש. החופרים הציעו שזהו מקדש שער שחולל בכוונה.",
      "tie": {
        "book": "מלכים ב",
        "chapter": 18,
        "text": "החופרים קשרו זאת לרפורמה של חזקיהו: \"הוּא הֵסִיר אֶת הַבָּמוֹת\" (פסוק ד)."
      },
      "debate": "הפירוש שנוי במחלוקת: הארכאולוג דוד אוסישקין פרסם ב־2020 מאמר תגובה המטיל ספק בכך שהיה כאן מקדש.",
      "links": [
        {
          "label": "ויקיפדיה: תל לכיש",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%9C%D7%9B%D7%99%D7%A9"
        },
        {
          "label": "מאמר החופרים (אנגלית)",
          "url": "https://www.journals.uchicago.edu/doi/10.1086/703343"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Lachish_160313_01.jpg/960px-Lachish_160313_01.jpg",
        "alt": "שרידי שער העיר בתל לכיש",
        "author": "Oren Rozen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Lachish_160313_01.jpg"
      }
    },
    {
      "title": "מכתבי לכיש",
      "period": "ראשית המאה ה־6 לפנה\"ס, ערב חורבן בית ראשון",
      "where": "רובם במוזיאון הבריטי, מקצתם במוזיאון רוקפלר",
      "text": "מכתבים בדיו על שברי חרס, שרובם נמצאו בשכבת שרפה בבית השער. במכתב 4 נאמר שמצפים למשואות לכיש, כי את עזקה אין רואים.",
      "tie": {
        "book": "ירמיהו",
        "chapter": 34,
        "text": "הנביא מזכיר את אותן שתי ערים כאחרונות שעמדו מול בבל: \"אֶל לָכִישׁ וְאֶל עֲזֵקָה\" (פסוק ז)."
      },
      "debate": "יש המבינים מכאן שעזקה כבר נפלה, ויש הרואים בכך דיווח שגרתי על קשר עין.",
      "links": [
        {
          "label": "ויקיפדיה: מכתבי לכיש",
          "url": "https://he.wikipedia.org/wiki/%D7%9E%D7%9B%D7%AA%D7%91%D7%99_%D7%9C%D7%9B%D7%99%D7%A9"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Lachish%2CTell_ed_Duweir%2C_Letter_4_Wellcome_L0005980.jpg/960px-Lachish%2CTell_ed_Duweir%2C_Letter_4_Wellcome_L0005980.jpg",
        "alt": "שבר חרס ועליו כתב עברי קדום בדיו, מכתב לכיש מספר 4",
        "author": "Wellcome Collection",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Lachish%2CTell_ed_Duweir%2C_Letter_4_Wellcome_L0005980.jpg"
      }
    }
  ],
  "hazor": [
    {
      "title": "שער ששת התאים",
      "period": "המאה ה־10 או ה־9 לפנה\"ס",
      "where": "גן לאומי תל חצור",
      "text": "שער עם שלושה תאים בכל צד. יגאל ידין חשף אותו, ומצא ששערי מגידו וגזר בנויים לפי אותה תוכנית.",
      "tie": {
        "book": "מלכים א",
        "chapter": 9,
        "text": "הפסוק מונה יחד את שלוש הערים שבנה שלמה: \"וְאֶת חָצֹר וְאֶת מְגִדּוֹ וְאֶת גָּזֶר\" (פסוק טו). שלושתן שולטות בעמק גדול על הדרך הראשית בין מצרים למסופוטמיה, וחצור שומרת על עמק החולה.",
        "booklet": "מלכים א ט׳"
      },
      "debate": "יש חוקרים, ובהם ישראל פינקלשטיין, המאחרים את הבנייה למאה ה־9, לימי בית עמרי.",
      "links": [
        {
          "label": "ויקיפדיה: תל חצור",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%97%D7%A6%D7%95%D7%A8"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Hatzor-SolomonicGate.jpg/960px-Hatzor-SolomonicGate.jpg",
        "alt": "יסודות שער ששת התאים בתל חצור",
        "author": "האיל הניאוליתי",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Hatzor-SolomonicGate.jpg"
      }
    },
    {
      "title": "מפעל המים",
      "period": "המאה ה־9 לפנה\"ס",
      "where": "גן לאומי תל חצור",
      "text": "פיר עמוק ומנהרה מדורגת שנחצבו בסלע עד למי התהום, כדי שיהיו מים בתוך העיר גם בזמן מצור. ידין ייחס את המפעל לימי אחאב.",
      "tie": {
        "book": "מלכים א",
        "chapter": 22,
        "text": "הפרק מסכם את אחאב ומזכיר את \"כָל הֶעָרִים אֲשֶׁר בָּנָה\" (פסוק לט) בלי לומר אילו. הממצאים מוסיפים לרשימה את חצור ואת מגידו, ומגלים מלך בונה וחזק.",
        "booklet": "מלכים א כ״ב"
      },
      "links": [
        {
          "label": "ויקיפדיה: תל חצור",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%97%D7%A6%D7%95%D7%A8"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Hatzor-WaterTunnel.jpg/960px-Hatzor-WaterTunnel.jpg",
        "alt": "המנהרה במפעל המים של חצור",
        "author": "האיל הניאוליתי",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Hatzor-WaterTunnel.jpg"
      }
    },
    {
      "title": "הארמון הכנעני השרוף",
      "period": "המאה ה־13 לפנה\"ס",
      "where": "גן לאומי תל חצור",
      "text": "ארמון מפואר שחרב בשרפה גדולה, ובו פסלים שראשיהם הותזו בכוונה.",
      "tie": {
        "book": "שופטים",
        "chapter": 4,
        "text": "חצור היא עירו של יבין מלך כנען, האויב שמולו יצאו דבורה וברק. ביהושע י״א, י היא נקראת \"רֹאשׁ כָּל הַמַּמְלָכוֹת הָאֵלֶּה\", והארמון מראה כמה גדולה הייתה."
      },
      "debate": "אמנון בן־תור ראה כאן עדות לכיבוש בידי ישראל. שרון צוקרמן, שחפרה איתו, סברה שהעיר חרבה במאבק פנימי.",
      "links": [
        {
          "label": "ויקיפדיה: תל חצור",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%97%D7%A6%D7%95%D7%A8"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Tel-hazor-national-park-ceremonial-palace.JPG/960px-Tel-hazor-national-park-ceremonial-palace.JPG",
        "alt": "שרידי הארמון הכנעני בתל חצור",
        "author": "Mboesch",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Tel-hazor-national-park-ceremonial-palace.JPG"
      }
    }
  ],
  "megiddo": [
    {
      "title": "\"שער שלמה\"",
      "period": "המאה ה־10 או ה־9 לפנה\"ס",
      "where": "גן לאומי תל מגידו",
      "text": "שער גדול בעל שישה תאים, דומה לשערי חצור וגזר. אחרי שמצא את השער בחצור, סימן ידין על הקרקע במגידו היכן צפוי השער לעמוד, והפועלים שחפרו ומצאו אותו חשבו שהוא קוסם.",
      "tie": {
        "book": "מלכים א",
        "chapter": 9,
        "text": "ידין נעזר בפסוק על חצור, מגידו וגזר (פסוק טו) כדי לדעת היכן לחפש. מגידו היא השומרת של עמק יזרעאל.",
        "booklet": "מלכים א ט׳"
      },
      "debate": "משלחת מגידו, בראשות ישראל פינקלשטיין, מתארכת את השער למאה ה־9, לימי בית עמרי.",
      "links": [
        {
          "label": "ויקיפדיה: תל מגידו",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Outer_opening_of_the_chambered_gate_at_Megiddo_%28B%29_%2820693218186%29.jpg/960px-Outer_opening_of_the_chambered_gate_at_Megiddo_%28B%29_%2820693218186%29.jpg",
        "alt": "שער העיר בתל מגידו",
        "author": "Ian Scott",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Outer_opening_of_the_chambered_gate_at_Megiddo_%28B%29_%2820693218186%29.jpg"
      }
    },
    {
      "title": "האורוות",
      "period": "כיום מקובל: המאה ה־9 או ה־8 לפנה\"ס",
      "where": "גן לאומי תל מגידו",
      "text": "מבנים ארוכים עם שורות עמודים ושקתות אבן. החופרים משיקגו קראו להם \"אורוות שלמה\". בדקו את השקתות עם סוסים אמיתיים, והגובה התאים.",
      "tie": {
        "book": "מלכים א",
        "chapter": 5,
        "text": "הפרק מתאר את צבא הרכב של שלמה: \"אַרְבָּעִים אֶלֶף אֻרְוֺת סוּסִים\" (פסוק ו). כאן אפשר לדמיין איך נראתה אורווה מלכותית.",
        "booklet": "מלכים א ה׳"
      },
      "debate": "אדם זרטל החזיק בתיארוך לימי שלמה, ידין איחר לימי אחאב, וחוקרים אחרים, ובהם יוחנן אהרוני, סברו שאלה בכלל מחסנים.",
      "links": [
        {
          "label": "ויקיפדיה: תל מגידו",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/%D7%A9%D7%95%D7%A7%D7%AA_%D7%91%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95.jpg/960px-%D7%A9%D7%95%D7%A7%D7%AA_%D7%91%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95.jpg",
        "alt": "שוקת אבן בתל מגידו",
        "author": "יאיר דב",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "source": "https://commons.wikimedia.org/wiki/File:%D7%A9%D7%95%D7%A7%D7%AA_%D7%91%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95.jpg"
      }
    },
    {
      "title": "החנית שפוגעת גם מאחור",
      "period": "תקופת המקרא",
      "where": "כלי נשק שנמצאו בתל מגידו",
      "text": "לפי ממצאי נשק קדומים, למשל ממגידו, גם הקצה האחורי של החנית היה מחודד, אף שפחות מן הלהב.",
      "tie": {
        "book": "שמואל ב",
        "chapter": 2,
        "text": "כך מובן איך אבנר הרג את עשהאל הרודף אחריו בלי להסתובב: \"וַיַּכֵּהוּ אַבְנֵר בְּאַחֲרֵי הַחֲנִית אֶל הַחֹמֶשׁ\" (פסוק כג). הקרב עצמו היה ליד גבעון, לא במגידו.",
        "booklet": "שמואל ב ב׳"
      },
      "links": []
    },
    {
      "title": "מפעל המים",
      "period": "כנראה המאה ה־9 לפנה\"ס",
      "where": "גן לאומי תל מגידו",
      "text": "פיר עמוק שנחצב בתוך העיר, ובתחתיתו מנהרה ארוכה אל מעיין שמחוץ לחומה. המעיין הוסתר מבחוץ בקיר, וכך אפשר היה לשאוב מים גם במצור. אפשר לרדת ולעבור במנהרה.",
      "tie": {
        "book": "מלכים א",
        "chapter": 22,
        "text": "מגידו היא אחת הערים שלפי הממצאים בנה אחאב, והיא מצטרפת אל \"כָל הֶעָרִים אֲשֶׁר בָּנָה\" (פסוק לט).",
        "booklet": "מלכים א כ״ב"
      },
      "links": [
        {
          "label": "ויקיפדיה: תל מגידו",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Meggido_Water_System_stairs_%284_of_4%29_0681_%28520317265%29.jpg/960px-Meggido_Water_System_stairs_%284_of_4%29_0681_%28520317265%29.jpg",
        "alt": "מדרגות ומנהרה במפעל המים של מגידו",
        "author": "James Emery",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Meggido_Water_System_stairs_%284_of_4%29_0681_%28520317265%29.jpg"
      }
    }
  ],
  "gezer": [
    {
      "title": "שורת המצבות",
      "period": "תקופת הברונזה התיכונה, סביב 1600 לפנה\"ס",
      "where": "גן לאומי תל גזר",
      "text": "עשר אבנים גדולות עומדות בשורה, הגבוהה שבהן כשלושה מטרים. כנראה היה זה מקום פולחן כנעני, או מקום לכריתת בריתות. בימי שלמה הן כבר היו עתיקות מאוד.",
      "tie": {
        "book": "מלכים א",
        "chapter": 3,
        "text": "שלמה נושא את בת פרעה (פסוק א), ובפרק ט׳, טז מתברר שפרעה כבש את גזר, שרף אותה ונתן אותה \"שִׁלֻּחִים לְבִתּוֹ\". ייתכן שכיבוש העיר הוא שהוביל לנישואים.",
        "booklet": "מלכים א ג׳"
      },
      "debate": "החוברת מזהה את פרעה עם סיאמון, אבל חוקרים אחרים חולקים. בדיקות פחמן־14 מ־2023 מקדימות את החורבן שיוחס לו למאה ה־11.",
      "links": [
        {
          "label": "ויקיפדיה: תל גזר",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%92%D7%96%D7%A8"
        },
        {
          "label": "המחקר מ־2023 (אנגלית)",
          "url": "https://doi.org/10.1371/journal.pone.0293119"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Standing_Stones_at_Gezer_%285758789507%29.jpg/960px-Standing_Stones_at_Gezer_%285758789507%29.jpg",
        "alt": "שורת מצבות אבן גבוהות בתל גזר",
        "author": "Ian Scott",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Standing_Stones_at_Gezer_(5758789507).jpg"
      }
    },
    {
      "title": "\"שער שלמה\"",
      "period": "המאה ה־10 לפנה\"ס, לפי תיארוך מ־2023",
      "where": "גן לאומי תל גזר",
      "text": "שער בעל שישה תאים, שנחשב בתחילה למצודה חשמונאית. ידין זיהה אותו מחדש לפי הדמיון לחצור ולמגידו, והחפירות אישרו שזהו שער מתקופת המלוכה.",
      "tie": {
        "book": "מלכים א",
        "chapter": 9,
        "text": "אחרי שקיבל את העיר השרופה, \"וַיִּבֶן שְׁלֹמֹה אֶת גָּזֶר\" (פסוק יז). היא שומרת על הדרך הראשית בשפלה, כמו מגידו וחצור בעמקים שלהן.",
        "booklet": "מלכים א ט׳"
      },
      "links": [
        {
          "label": "ויקיפדיה: תל גזר",
          "url": "https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%92%D7%96%D7%A8"
        },
        {
          "label": "המחקר מ־2023 (אנגלית)",
          "url": "https://doi.org/10.1371/journal.pone.0293119"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Gezer.JPG/960px-Gezer.JPG",
        "alt": "שרידי שער שלמה בתל גזר",
        "author": "Mickael101",
        "license": "נחלת הכלל",
        "licenseUrl": "https://commons.wikimedia.org/wiki/File:Gezer.JPG",
        "source": "https://commons.wikimedia.org/wiki/File:Gezer.JPG"
      }
    },
    {
      "title": "חתיכות הכסף",
      "period": "תקופת הברונזה המאוחרת, לפי החוברת",
      "where": "נמצאו בתל גזר",
      "text": "לפני המטבעות שילמו בכסף שקול: חתכו מטילים לחתיכות ושקלו אותן מול אבן. מכאן \"שקל\", שהוא משקל, ומכאן גם הביטוי \"בצע כסף\", חתיכת כסף בצועה.",
      "tie": {
        "book": "מלכים א",
        "chapter": 8,
        "text": "בתיאור המקדש של שלמה כמעט אין כסף, אף שהוא היה אז אמצעי התשלום. בפרק י׳, כא נאמר שהכסף \"לֹא נֶחְשָׁב בִּימֵי שְׁלֹמֹה לִמְאוּמָה\", והחוברת שואלת מדוע הוא נעדר דווקא מן המקדש.",
        "booklet": "מלכים א ח׳"
      },
      "debate": "מחקר שפורסם ב־2023 מקדים חלק ממטמוני הכסף של גזר לתקופת הברונזה התיכונה.",
      "links": [
        {
          "label": "על המחקר (אנגלית)",
          "url": "https://www.livescience.com/ancient-silver-hoards-israel-gaza"
        }
      ],
      "image": {
        "src": "data/images/booklet-melachim-a-8-silver.jpg",
        "alt": "עשרות חתיכות כסף חתוכות מתל גזר",
        "booklet": "מלכים א ח׳",
        "whole": true
      }
    }
  ],
  "gibeon": [
    {
      "title": "הבריכה הגדולה",
      "period": "תקופת הברזל, מהמאה ה־12 או ה־11 לפנה\"ס",
      "where": "אל־ג׳יב, צפונית־מערבית לירושלים",
      "text": "בור עגול ענק שנחצב בסלע, ברוחב של יותר מ־11 מטר ובעומק של כ־11 מטר, עם 79 מדרגות היורדות אל המים, לשעת מצור. בתוכו נמצאו ידיות כדים שעליהן חרוט השם \"גבען\", וכך התחזק הזיהוי של המקום עם גבעון.",
      "tie": {
        "book": "שמואל ב",
        "chapter": 2,
        "text": "אנשי אבנר ואנשי יואב נפגשים \"עַל בְּרֵכַת גִּבְעוֹן\" ויושבים משני צדיה (פסוק יג), ומשם מתחיל הקרב. ייתכן שה\"בריכה\" שבפסוק היא מפעל המים הזה.",
        "booklet": "שמואל ב ב׳"
      },
      "debate": "הזיהוי עם הבריכה שבפסוק אפשרי, אבל אין לו הוכחה.",
      "links": [
        {
          "label": "ויקיפדיה: גבעון",
          "url": "https://he.wikipedia.org/wiki/%D7%92%D7%91%D7%A2%D7%95%D7%9F"
        },
        {
          "label": "מוזיאון פן, המשלחת שחפרה כאן (אנגלית)",
          "url": "https://www.penn.museum/sites/expedition/?p=32497"
        }
      ],
      "image": {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/The_Pool_of_Gibeon.png/960px-The_Pool_of_Gibeon.png",
        "alt": "הבריכה העגולה החצובה בגבעון ומדרגות לאורך הדופן",
        "author": "Natritmeyer",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "source": "https://commons.wikimedia.org/wiki/File:The_Pool_of_Gibeon.png"
      }
    }
  ]
};
