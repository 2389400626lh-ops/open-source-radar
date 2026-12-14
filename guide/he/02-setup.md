# 2. הגדרת כלי העבודה

תצטרכו Git, חשבון GitHub, דרך לאימות, עורך קוד, ואת כלי הפיתוח (toolchain) של השפה שבה כתוב הפרויקט שתבחרו. הגדרה חד-פעמית כזו לוקחת בערך שעה.

## Git

התקינו את Git:

- **macOS:** `xcode-select --install` (מתקין את Git עם Command Line Tools), או `brew install git` דרך [Homebrew](https://brew.sh).
- **Windows:** [Git for Windows](https://git-scm.com/download/win). הוא כולל את Git Bash, טרמינל שמריץ את הפקודות במדריך הזה.
- **Linux:** מנהל החבילות של ההפצה, למשל `sudo apt install git` או `sudo dnf install git`.

הגדירו ל-Git מי אתם. השתמשו באותה כתובת אימייל כמו בחשבון ה-GitHub שלכם (או בכתובת ה-noreply הפרטית של GitHub, ראו למטה) כדי שה-commits ישויכו לפרופיל שלכם:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase true
```

### שמירה על פרטיות האימייל (אופציונלי)

GitHub נותן לכל חשבון כתובת noreply בצורה `12345678+username@users.noreply.github.com`. תמצאו אותה תחת **Settings → Emails**, הפעילו את **Keep my email addresses private**, והשתמשו בכתובת הזו בתור `user.email`. ה-commits עדיין נספרים בפרופיל שלכם.

> **טעות נפוצה:** לבצע commit עם אימייל שלא משויך לחשבון ה-GitHub שלכם. ה-commits יופיעו בלי תמונת הפרופיל שלכם ולא ייספרו בפרופיל. בדקו עם `git config user.email` והשוו ל-**Settings → Emails**.

## חשבון GitHub ואימות

1. צרו חשבון ב-[github.com](https://github.com). בחרו שם משתמש מקצועי; הוא מופיע על כל תרומה.
2. הפעילו אימות דו-שלבי תחת **Settings → Password and authentication**. ארגונים רבים דורשים זאת.
3. הגדירו דרך שבה Git יזדהה מול GitHub. הדרך הקלה ביותר היא GitHub CLI:

```bash
# macOS: brew install gh   Windows: winget install GitHub.cli   Linux: ראו cli.github.com
gh auth login          # בחרו GitHub.com, HTTPS, והתחברו דרך הדפדפן
gh auth setup-git      # מאפשר ל-git לדחוף דרך HTTPS באמצעות ההתחברות הזו
```

לחלופין, [הוסיפו מפתח SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent) ובצעו clone עם כתובות `git@github.com:`.

## עורך קוד

השתמשו במה שנוח לכם. [VS Code](https://code.visualstudio.com) היא בחירה נפוצה: יש בו אינטגרציה טובה עם Git, וההרחבות הרשמיות לשפות נותנות לכם עיצוב קוד ובדיקת שגיאות. JetBrains IDEs, Neovim, Zed ו-Emacs כולן מצוינות.

שתי הגדרות חוסכות הערות ב-review:

- **Format on save** עם ה-formatter של הפרויקט (Prettier, Black, rustfmt, gofmt וכן הלאה).
- **כיבוד `.editorconfig`**. פרויקטים רבים כוללים קובץ כזה שמגדיר הזחה וסופי שורה.

## פקודות ה-Git שבאמת תשתמשו בהן

| פקודה | מה היא עושה |
| --- | --- |
| `git clone URL` | הורדת מאגר |
| `git status` | הצגת מה השתנה |
| `git switch -c fix-typo` | יצירה ומעבר ל-branch חדש |
| `git add path/to/file` | הוספת שינוי לשלב ה-staging ל-commit הבא |
| `git commit -m "message"` | שמירת השינויים שב-staging |
| `git push -u origin fix-typo` | העלאת ה-branch שלכם |
| `git fetch upstream` | הורדת השינויים האחרונים מהפרויקט המקורי |
| `git rebase upstream/main` | הרצה מחדש של ה-commits שלכם מעל השינויים האלה |
| `git log --oneline -10` | צפייה ב-commits אחרונים |
| `git diff` | הצגת שינויים שלא ב-staging (`git diff --staged` לשינויים שב-staging) |

אם מעולם לא השתמשתם ב-Git, הקדישו 30 דקות ל-[Learn Git Branching](https://learngitbranching.js.org) קודם. זה אינטראקטיבי ומכסה בדיוק את מה שצריך.

## כלי שפה (Toolchains)

התקינו את כלי הפיתוח של הפרויקט שתבחרו, בגרסה שהפרויקט מבקש (חפשו קבצים כמו `.nvmrc`, `.python-version`, `rust-toolchain.toml`, `go.mod`, `.tool-versions`). [המדריכים המהירים לשפות](../../languages/README.md) מרכזים את הפקודות המקובלות לכל שפה.

מנהלי גרסאות הופכים את זה לפשוט:

- **מספר שפות:** [mise](https://mise.jdx.dev) או [asdf](https://asdf-vm.com)
- **Node.js:** [fnm](https://github.com/Schniz/fnm) או nvm. ראו את [המדריך המהיר ל-JavaScript](../../languages/javascript.md#setup) להגדרת pnpm, Yarn ו-Corepack.
- **Python:** [uv](https://docs.astral.sh/uv/) (`uv python install 3.12`)
- **Rust:** [rustup](https://rustup.rs)
- **Go:** המתקין הרשמי, או מנהל החבילות שלכם; Go מוריד בעצמו גרסאות toolchain חדשות יותר כש-`go.mod` דורש אחת

## רשימת בדיקה

- [ ] `git --version` עובד ו-`git config user.email` תואם לאימייל בחשבון ה-GitHub שלי.
- [ ] אימות דו-שלבי פעיל.
- [ ] `gh auth status` (או `ssh -T git@github.com`) מראה שאני יכול להתחבר.
- [ ] העורך שלי מעצב את הקוד בשמירה.

הבא: [בחירת פרויקט](03-choose-a-project.md)
