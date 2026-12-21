/* ===== week 4: matrices (VPL assignment 8, exam question 3) ===== */
DATA.units.push(
{id: `4.1`, week: 4, title: `מטריצה: שורות, עמודות ומעבר`,
one: `מטריצה היא <b>רשימה שכל איבר בה הוא רשימה</b>: כל איבר הוא שורה. ניגשים לתא בשני צעדים, קודם השורה ואז העמודה (<code>mat[r][c]</code>), וכל מה שידעת על רשימות עובד כמו שהוא על כל שורה.`,
definition: `
<pre class='code'>mat = [[4, 8, 1, 5],
       [7, 2, 9, 3],
       [6, 0, 5, 8]]
mat[1]          # [7, 2, 9, 3]   a whole row (a regular list)
mat[1][2]       # 9              row 1, column 2
rows = len(mat)       # 3
cols = len(mat[0])    # 4        (mat must not be empty!)

for r in range(rows):        # go over all the cells
    for c in range(cols):
        ... mat[r][c] ...</pre>
<ul>
<li><b><code>mat[1][2]</code> הוא שתי פעולות:</b> <code>mat[1]</code> מחזיר רשימה, ו-<code>[2]</code> לוקח ממנה תא. לכן הסדר הוא תמיד שורה ואז עמודה.</li>
<li><b>שורה קיימת, עמודה לא.</b> את שורה r מקבלים מוכנה: <code>mat[r]</code>. לעמודה c אין משתנה משלה, ואוספים אותה תא-תא: <code>mat[0][c]</code>, <code>mat[1][c]</code>, <code>mat[2][c]</code>.</li>
<li><b>מי בלולאה החיצונית?</b> תשובה אחת לכל שורה → r בחוץ. תשובה אחת לכל עמודה → c בחוץ. המונה מתאפס <b>בתוך</b> החיצונית, לפני הפנימית.</li>
<li><b>הגישה לא משתנה:</b> גם כש-c בחוץ כותבים <code>mat[r][c]</code>. רק סדר הלולאות מתחלף.</li>
<li><b>בניית מטריצה:</b> בונים שורה ריקה, ממלאים אותה, ומוסיפים אותה למטריצה.</li>
</ul>
<pre class='code'>new = []
for r in range(rows):
    row = []                 # a NEW list in every round
    for c in range(cols):
        row.append(0)
    new.append(row)          # after the inner loop</pre>`,
visual: `<svg viewBox='0 0 640 256' class='viz' role='img' aria-label='מטריצה של 3 שורות ו-4 עמודות, התא בשורה 1 ועמודה 2 מסומן'><g direction='ltr'><text x='162' y='28' text-anchor='middle' class='mono' style='font-size:13px'>0</text><text x='224' y='28' text-anchor='middle' class='mono' style='font-size:13px'>1</text><text x='286' y='28' text-anchor='middle' class='mono' style='font-size:13px'>2</text><text x='348' y='28' text-anchor='middle' class='mono' style='font-size:13px'>3</text><text x='118' y='70' text-anchor='middle' class='mono' style='font-size:13px'>0</text><rect x='134' y='38' width='56' height='56' rx='6' class='b2'/><text x='162' y='72.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>4</text><rect x='196' y='38' width='56' height='56' rx='6' class='b2'/><text x='224' y='72.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>8</text><rect x='258' y='38' width='56' height='56' rx='6' class='b3'/><text x='286' y='72.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>1</text><rect x='320' y='38' width='56' height='56' rx='6' class='b2'/><text x='348' y='72.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>5</text><text x='118' y='132' text-anchor='middle' class='mono' style='font-size:13px'>1</text><rect x='134' y='100' width='56' height='56' rx='6' class='b2'/><text x='162' y='134.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='196' y='100' width='56' height='56' rx='6' class='b2'/><text x='224' y='134.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>2</text><rect x='258' y='100' width='56' height='56' rx='6' class='b1'/><text x='286' y='134.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>9</text><rect x='320' y='100' width='56' height='56' rx='6' class='b2'/><text x='348' y='134.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>3</text><text x='118' y='194' text-anchor='middle' class='mono' style='font-size:13px'>2</text><rect x='134' y='162' width='56' height='56' rx='6' class='b2'/><text x='162' y='196.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>6</text><rect x='196' y='162' width='56' height='56' rx='6' class='b2'/><text x='224' y='196.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>0</text><rect x='258' y='162' width='56' height='56' rx='6' class='b3'/><text x='286' y='196.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>5</text><rect x='320' y='162' width='56' height='56' rx='6' class='b2'/><text x='348' y='196.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>8</text><text x='62' y='134' text-anchor='middle' class='mono' style='font-size:13px'>mat[1] →</text><text x='287' y='246' text-anchor='middle' class='mono' style='font-size:13px'>↑ col 2</text><text x='410' y='66' text-anchor='start' class='mono' style='font-size:13px'>mat[1]      → [7, 2, 9, 3]</text><text x='410' y='100' text-anchor='start' class='mono' style='font-size:13px'>mat[1][2]   → 9</text><text x='410' y='134' text-anchor='start' class='mono' style='font-size:13px'>len(mat)    → 3  rows</text><text x='410' y='168' text-anchor='start' class='mono' style='font-size:13px'>len(mat[0]) → 4  cols</text></g></svg>
<p>שורה 1 היא רשימה אחת רצופה, ולכן <code>mat[1]</code> נותן אותה בבת אחת. עמודה 2 (בוורוד, יחד עם התא הירוק) מפוזרת בין שלוש רשימות שונות, ולכן צריך לולאה על r כדי לעבור עליה.</p>`,
steps: [
`<b>מה התשובה?</b> מספר אחד לכל המטריצה, רשימה עם ערך לכל שורה, רשימה עם ערך לכל עמודה, או מטריצה חדשה.`,
`<b>קבע את סדר הלולאות:</b> לפי שורות → <code>for r</code> בחוץ. לפי עמודות → <code>for c</code> בחוץ.`,
`<b>מקם את האתחול:</b> צובר לכל המטריצה לפני שתי הלולאות. צובר לשורה (או לעמודה) בין החיצונית לפנימית.`,
`<b>מקם את הסיכום:</b> <code>append</code> של התוצאה אחרי הפנימית, בתוך החיצונית. <code>return</code> אחרי שתיהן.`,
`<b>מטריצה ריקה:</b> <code>len(mat[0])</code> קורס על <code>[]</code>. אם השאלה מרשה מטריצה ריקה, טפל בה בשורה הראשונה.`],
example: `
<p class='ex-q'>פונקציה שמחזירה את האינדקס של העמודה שסכומה הגדול ביותר. בשוויון, השמאלית. למטריצה ריקה <code>-1</code>.</p>
<pre class='code'>def col_sum(mat, c):
    total = 0
    for r in range(len(mat)):     # c stays fixed, r moves down
        total += mat[r][c]
    return total

def heaviest_col(mat):
    if len(mat) == 0:
        return -1
    best_c = 0
    best = col_sum(mat, 0)
    for c in range(1, len(mat[0])):
        s = col_sum(mat, c)
        if s &gt; best:
            best = s
            best_c = c
    return best_c

print(heaviest_col([[4, 8, 1], [7, 2, 9]]))   # 0   (sums: 11, 10, 10)</pre>
<p>זה "מקסימום לפי מדד" מיחידה 3.3, רק שהמדד הוא סכום של עמודה. פונקציית העזר מטפלת בעמודה אחת, ולכן ב-<code>heaviest_col</code> אין לולאה מקוננת בכלל.</p>`,
mistake: `
<p><b>לשכפל שורה עם כוכבית:</b></p>
<pre class='code'>mat = [[0] * 3] * 2
mat[0][0] = 5
print(mat)        # [[5, 0, 0], [5, 0, 0]]   both rows changed!</pre>
<p><code>* 2</code> לא בונה שתי שורות. הוא שם פעמיים את אותו חץ לאותה רשימה (aliasing, יחידה 3.4). <code>[0] * 3</code> לבדו בסדר, כי מספרים אי אפשר לשנות מבפנים. הבעיה היא רק בשכפול של <b>רשימה</b>.</p>
<p><b>להפוך את האינדקסים:</b> <code>mat[c][r]</code>. במטריצה ריבועית אין שגיאה, רק תשובה שגויה. לכן בודקים תמיד על מטריצה <b>לא ריבועית</b>.</p>
<p><b>לשכוח לאפס את הצובר</b> בין שורה לשורה: הסכום של שורה 1 כולל גם את שורה 0.</p>`,
patterns: `
<ul>
<li><b>מטריצה או רשימת רשימות מופיעה ב-5 מתוך 6 המבחנים</b>, ומ-2025 היא שאלה 3: 35 נקודות, השאלה הכבדה במבחן.</li>
<li><b>שני סעיפים:</b> כמעט תמיד סעיף א' מטפל בשורה, בעמודה או בתא אחד, וסעיף ב' רץ על כולם ובוחר או אוסף. זה המבנה של הדוגמה כאן.</li>
<li><b>מטלה 8 בקורס</b> ("העמודה שבה תו מופיע הכי הרבה") היא הדוגמה כאן, עם ספירה במקום סכום.</li>
</ul>`,
exercises: [
{id: `4.1.1`, level: 1, fn: true, title: `סכומי שורות`, statement: `<code>row_sums(mat)</code> מחזירה רשימה שבה בתא r נמצא סכום השורה r. למטריצה ריקה מחזירה <code>[]</code>.`,
io: `row_sums([[1, 2, 3], [4, 5, 6]])  →  [6, 15]`, starter: `def row_sums(mat):
    pass
`,
tests: [{c: `row_sums([[1, 2, 3], [4, 5, 6]])`, out: `[6, 15]`}, {c: `row_sums([])`, out: `[]`}, {c: `row_sums([[7]])`, out: `[7]`}, {c: `row_sums([[1, -1], [0, 0], [5, 5]])`, out: `[0, 0, 10]`}],
hints: [`הצובר של שורה מתאפס בתחילת כל סיבוב של הלולאה החיצונית.`, `ה-<code>append</code> בא אחרי הלולאה הפנימית, באותה הזחה שלה. (אחרי שהצלחת: אפשר גם <code>sum(mat[r])</code>, כי שורה היא רשימה רגילה.)`],
solution: `def row_sums(mat):
    result = []
    for r in range(len(mat)):
        total = 0
        for c in range(len(mat[r])):
            total += mat[r][c]
        result.append(total)
    return result
`},
{id: `4.1.2`, level: 1, fn: true, title: `מטריצה חדשה`, statement: `<code>new_matrix(rows, cols, x)</code> מחזירה מטריצה חדשה בגודל rows על cols שכל התאים בה שווים ל-x. השורות חייבות להיות <b>נפרדות</b>: שינוי של תא אחד לא ישנה שורה אחרת. (חלק מהבדיקות משנות תא ומדפיסות את המטריצה.)`,
io: `new_matrix(2, 3, 0)   →  [[0, 0, 0], [0, 0, 0]]
m = new_matrix(2, 3, 0)
m[0][0] = 5           →  m is [[5, 0, 0], [0, 0, 0]]`, starter: `def new_matrix(rows, cols, x):
    pass
`,
tests: [{c: `new_matrix(2, 3, 0)`, out: `[[0, 0, 0], [0, 0, 0]]`}, {pre: `m = new_matrix(2, 3, 0)
m[0][0] = 5`, c: `m`, out: `[[5, 0, 0], [0, 0, 0]]`}, {c: `new_matrix(1, 1, 8)`, out: `[[8]]`}, {c: `new_matrix(0, 4, 1)`, out: `[]`}],
hints: [`בנייה של שורה: <code>row = []</code>, לולאה על העמודות, ואז <code>mat.append(row)</code>.`, `אם הבדיקה השנייה נכשלת, כל השורות שלך הן אותה רשימה. <code>row = []</code> צריך להיות <b>בתוך</b> הלולאה החיצונית.`],
solution: `def new_matrix(rows, cols, x):
    mat = []
    for r in range(rows):
        row = []
        for c in range(cols):
            row.append(x)
        mat.append(row)
    return mat
`},
{id: `4.1.3`, level: 2, fn: true, title: `המקסימום בכל עמודה`, statement: `<code>col_maxes(mat)</code> מחזירה רשימה שבה בתא c נמצא הערך הגדול ביותר בעמודה c. כל השורות באותו אורך. למטריצה ריקה <code>[]</code>. בלי <code>max</code>.`,
io: `col_maxes([[4, 8, 1], [7, 2, 9]])  →  [7, 8, 9]`, starter: `def col_maxes(mat):
    pass
`,
tests: [{c: `col_maxes([[4, 8, 1], [7, 2, 9]])`, out: `[7, 8, 9]`}, {c: `col_maxes([])`, out: `[]`}, {c: `col_maxes([[-5, -2], [-3, -9], [-4, -4]])`, out: `[-3, -2]`}, {c: `col_maxes([[1], [6], [3]])`, out: `[6]`}],
hints: [`תשובה אחת לכל עמודה, ולכן <code>for c</code> בחוץ ו-<code>for r</code> בפנים. הגישה נשארת <code>mat[r][c]</code>.`, `מאתחלים לראש העמודה: <code>best = mat[0][c]</code>. אתחול ל-0 נכשל בבדיקה עם השליליים.`],
solution: `def col_maxes(mat):
    if len(mat) == 0:
        return []
    result = []
    for c in range(len(mat[0])):
        best = mat[0][c]
        for r in range(1, len(mat)):
            if mat[r][c] > best:
                best = mat[r][c]
        result.append(best)
    return result
`},
{id: `4.1.4`, level: 2, fn: true, title: `מטריצה משוחלפת`, statement: `<code>transpose(mat)</code> מחזירה מטריצה <b>חדשה</b> שבה השורות הפכו לעמודות: התא <code>[r][c]</code> של המקור נמצא ב-<code>[c][r]</code> של התוצאה. המקור לא משתנה. מניחים שהמטריצה לא ריקה.`,
io: `transpose([[1, 2, 3], [4, 5, 6]])  →  [[1, 4], [2, 5], [3, 6]]`, starter: `def transpose(mat):
    pass
`,
tests: [{c: `transpose([[1, 2, 3], [4, 5, 6]])`, out: `[[1, 4], [2, 5], [3, 6]]`}, {c: `transpose([[1, 2, 3]])`, out: `[[1], [2], [3]]`}, {c: `transpose([[7]])`, out: `[[7]]`}, {pre: `m = [[1, 2], [3, 4]]`, c: `(transpose(m), m)`, out: `([[1, 3], [2, 4]], [[1, 2], [3, 4]])`}],
hints: [`מה הגודל של התוצאה? למטריצה של 2 על 3 יוצאת מטריצה של 3 על 2. כל <b>עמודה</b> במקור היא שורה בתוצאה.`, `לכן החיצונית רצה על c, ובכל סיבוב בונים <code>row</code> חדשה מכל ה-<code>mat[r][c]</code>.`],
solution: `def transpose(mat):
    result = []
    for c in range(len(mat[0])):
        row = []
        for r in range(len(mat)):
            row.append(mat[r][c])
        result.append(row)
    return result
`},
{id: `4.1.5`, level: 2, fn: true, title: `שורות עולות`, statement: `<code>count_rising_rows(mat)</code> מחזירה כמה שורות במטריצה עולות ממש, כלומר כל איבר גדול מזה שלפניו. שורה עם איבר אחד נחשבת עולה.`,
io: `count_rising_rows([[1, 2, 5], [3, 3, 4], [0, 7, 9]])  →  2`, starter: `def count_rising_rows(mat):
    pass
`,
tests: [{c: `count_rising_rows([[1, 2, 5], [3, 3, 4], [0, 7, 9]])`, out: `2`}, {c: `count_rising_rows([[5, 4], [2, 1]])`, out: `0`}, {c: `count_rising_rows([[3], [1]])`, out: `2`}, {c: `count_rising_rows([])`, out: `0`}, {c: `count_rising_rows([[1, 2, 3, 0], [1, 2, 3, 4]])`, out: `1`}],
hints: [`פונקציית עזר <code>is_rising(row)</code> שמקבלת <b>רשימה</b> ומחזירה True/False. זה חומר של 3.2: זוגות צמודים.`, `עכשיו הפונקציה הראשית היא מעבר פשוט: <code>for row in mat</code>, ומונה. בלי אינדקסים בכלל.`],
solution: `def is_rising(row):
    for i in range(len(row) - 1):
        if row[i + 1] <= row[i]:
            return False
    return True

def count_rising_rows(mat):
    count = 0
    for row in mat:
        if is_rising(row):
            count += 1
    return count
`},
{id: `4.1.6`, level: 3, exam: true, fn: true, title: `השורה היציבה (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>row_range(mat, r)</code> מחזירה את ההפרש בין הערך הגדול לקטן בשורה r. מניחים ש-r חוקי ושהשורה לא ריקה. בלי <code>max</code> ובלי <code>min</code>.<br><b>סעיף ב':</b> <code>most_stable_row(mat)</code> מחזירה את האינדקס של השורה שההפרש שלה הוא <b>הקטן ביותר</b>. בשוויון מחזירים את השורה <b>האחרונה</b>. למטריצה ריקה <code>-1</code>. <b>חייב לקרוא לסעיף א'</b>.`,
io: `row_range([[5, 9, 2], [4, 6, 5], [8, 8, 7]], 0)     →  7
most_stable_row([[5, 9, 2], [4, 6, 5], [8, 8, 7]])  →  2     (7, 2, 1)`, starter: `def row_range(mat, r):
    pass


def most_stable_row(mat):
    pass
`,
tests: [{c: `row_range([[5, 9, 2], [4, 6, 5], [8, 8, 7]], 0)`, out: `7`}, {c: `row_range([[-5, -9]], 0)`, out: `4`}, {c: `most_stable_row([[5, 9, 2], [4, 6, 5], [8, 8, 7]])`, out: `2`}, {c: `most_stable_row([])`, out: `-1`}, {c: `most_stable_row([[1, 2], [9, 5], [7, 8], [0, 6]])`, out: `2`}, {c: `most_stable_row([[3, 3], [1, 2]])`, out: `0`}],
hints: [`סעיף א': <code>row = mat[r]</code>, ומכאן זו רשימה רגילה. אתחול של הגדול והקטן ל-<code>row[0]</code>.`, `סעיף ב': מינימום לפי מדד. "האחרונה בשוויון" → מעדכנים ב-<code>&lt;=</code> ולא ב-<code>&lt;</code>.`, `ב-<code>[[1, 2], [9, 5], [7, 8], [0, 6]]</code> ההפרשים הם 1, 4, 1, 6. לשורות 0 ו-2 אותו הפרש, והתשובה 2.`],
solution: `def row_range(mat, r):
    row = mat[r]
    biggest = row[0]
    smallest = row[0]
    for x in row:
        if x > biggest:
            biggest = x
        if x < smallest:
            smallest = x
    return biggest - smallest


def most_stable_row(mat):
    if len(mat) == 0:
        return -1
    best_r = 0
    best = row_range(mat, 0)
    for r in range(1, len(mat)):
        d = row_range(mat, r)
        if d <= best:
            best = d
            best_r = r
    return best_r
`}],
quiz: [
{q: `מה יודפס?`, code: `mat = [[1, 2, 3], [4, 5, 6]]
print(mat[1][0], len(mat), len(mat[0]))`, options: [`2 2 3`, `4 2 3`, `4 3 2`, `2 3 2`], answer: 1, explain: `שורה 1, עמודה 0 היא 4. יש 2 שורות, ובכל שורה 3 איברים.`},
{q: `מה יודפס?`, code: `mat = [[0] * 2] * 3
mat[1][0] = 7
print(mat)`, options: [`[[0, 0], [7, 0], [0, 0]]`, `[[7, 0], [7, 0], [7, 0]]`, `[[0, 7], [0, 7], [0, 7]]`, `שגיאה`], answer: 1, explain: `<code>* 3</code> שם שלוש פעמים את אותה רשימה. יש בפועל שורה אחת, ולכן השינוי נראה בשלושתן.`},
{q: `מה יודפס?`, code: `mat = [[1, 2], [3, 4], [5, 6]]
s = 0
for r in range(len(mat)):
    s += mat[r][1]
print(s)`, options: [`7`, `9`, `12`, `21`], answer: 2, explain: `העמודה קבועה (1) והשורה משתנה: 2 + 4 + 6 = 12. זה סכום של עמודה.`},
{q: `מה יודפס?`, code: `mat = [[1, 2], [3, 4]]
result = []
total = 0
for row in mat:
    for x in row:
        total += x
    result.append(total)
print(result)`, options: [`[3, 7]`, `[3, 10]`, `[10]`, `[1, 3, 6, 10]`], answer: 1, explain: `total לא מתאפס בין השורות, ולכן בשורה השנייה הוא ממשיך מ-3: 3 + 3 + 4 = 10. כדי לקבל [3, 7] מאפסים אותו בתוך הלולאה החיצונית.`},
{q: `מה יקרה?`, code: `mat = [[1, 2, 3], [4, 5, 6]]
for c in range(len(mat[0])):
    for r in range(len(mat)):
        print(mat[c][r])`, options: [`יודפסו כל הששה, לפי עמודות`, `יודפסו כל הששה, לפי שורות`, `יודפסו 1 2 4 5 ואז IndexError`, `IndexError מיד`], answer: 2, explain: `האינדקסים הפוכים. c = 0 ו-c = 1 נותנים שורות קיימות (1, 2, 4, 5), ו-<code>mat[2]</code> כבר לא קיים. במטריצה ריבועית הבאג הזה היה עובר בלי שגיאה.`}]},

{id: `4.2`, week: 4, title: `אלכסונים, מסגרת ונחש`,
one: `הרבה שאלות לא רוצות את כל המטריצה אלא <b>חלק עם צורה</b>: אלכסון, מסגרת, משולש, או מעבר בסדר מיוחד. כל צורה כזו היא כלל פשוט על r ו-c, וברגע שכתבת את הכלל, הקוד כמעט כתוב.`,
definition: `
<pre class='code'># square matrix, n = len(mat)
mat[i][i]              # main diagonal: r == c
mat[i][n - 1 - i]      # secondary diagonal: r + c == n - 1
c &gt; r                  # above the main diagonal
c &lt; r                  # below the main diagonal

# frame of any matrix
r == 0 or r == rows - 1 or c == 0 or c == cols - 1

# snake: even rows left to right, odd rows right to left
for r in range(rows):
    if r % 2 == 0:
        for c in range(cols): ...
    else:
        for c in range(cols - 1, -1, -1): ...</pre>
<ul>
<li><b>אלכסון הוא לולאה אחת, לא שתיים.</b> בכל שורה יש בדיוק תא אחד עליו, ולכן i אחד קובע גם את השורה וגם את העמודה.</li>
<li><b>למה <code>n - 1 - i</code>?</b> באלכסון המשני, כשיורדים שורה זזים עמודה שמאלה. מתחילים ב-<code>n - 1</code>, וכל צעד מוריד 1. בדיקה: i = 0 נותן את הפינה הימנית, i = n - 1 נותן 0.</li>
<li><b>משולש:</b> במקום לבדוק <code>if c &lt; r</code> בכל תא, אפשר לקצר את הטווח: <code>for c in range(r)</code> עובר בדיוק על מה שמתחת לאלכסון, ו-<code>range(r + 1, n)</code> על מה שמעליו.</li>
<li><b>מסגרת עם תנאי אחד:</b> סריקה רגילה ו-<code>if</code> עם <code>or</code>. כל תא נבדק פעם אחת, ולכן פינות לא נספרות פעמיים.</li>
<li><b>נחש:</b> הזוגיות של מספר השורה בוחרת את הכיוון. השורות מתחלפות כרגיל.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 268' class='viz' role='img' aria-label='אלכסונים, מסגרת ונחש במטריצה 5 על 5'><g direction='ltr'><text x='100' y='22' text-anchor='middle' class='mono' style='font-size:13px'>diagonals</text><text x='320' y='22' text-anchor='middle' class='mono' style='font-size:13px'>frame</text><text x='540' y='22' text-anchor='middle' class='mono' style='font-size:13px'>snake</text><rect x='10' y='34' width='32' height='32' rx='6' class='b1'/><text x='26' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>00</text><rect x='46' y='34' width='32' height='32' rx='6' class='b2'/><text x='62' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>01</text><rect x='82' y='34' width='32' height='32' rx='6' class='b2'/><text x='98' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>02</text><rect x='118' y='34' width='32' height='32' rx='6' class='b2'/><text x='134' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>03</text><rect x='154' y='34' width='32' height='32' rx='6' class='b3'/><text x='170' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>04</text><rect x='10' y='70' width='32' height='32' rx='6' class='b2'/><text x='26' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>10</text><rect x='46' y='70' width='32' height='32' rx='6' class='b1'/><text x='62' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>11</text><rect x='82' y='70' width='32' height='32' rx='6' class='b2'/><text x='98' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>12</text><rect x='118' y='70' width='32' height='32' rx='6' class='b3'/><text x='134' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>13</text><rect x='154' y='70' width='32' height='32' rx='6' class='b2'/><text x='170' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>14</text><rect x='10' y='106' width='32' height='32' rx='6' class='b2'/><text x='26' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>20</text><rect x='46' y='106' width='32' height='32' rx='6' class='b2'/><text x='62' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>21</text><rect x='82' y='106' width='32' height='32' rx='6' class='b1'/><text x='98' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>22</text><rect x='118' y='106' width='32' height='32' rx='6' class='b2'/><text x='134' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>23</text><rect x='154' y='106' width='32' height='32' rx='6' class='b2'/><text x='170' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>24</text><rect x='10' y='142' width='32' height='32' rx='6' class='b2'/><text x='26' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>30</text><rect x='46' y='142' width='32' height='32' rx='6' class='b3'/><text x='62' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>31</text><rect x='82' y='142' width='32' height='32' rx='6' class='b2'/><text x='98' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>32</text><rect x='118' y='142' width='32' height='32' rx='6' class='b1'/><text x='134' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>33</text><rect x='154' y='142' width='32' height='32' rx='6' class='b2'/><text x='170' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>34</text><rect x='10' y='178' width='32' height='32' rx='6' class='b3'/><text x='26' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>40</text><rect x='46' y='178' width='32' height='32' rx='6' class='b2'/><text x='62' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>41</text><rect x='82' y='178' width='32' height='32' rx='6' class='b2'/><text x='98' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>42</text><rect x='118' y='178' width='32' height='32' rx='6' class='b2'/><text x='134' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>43</text><rect x='154' y='178' width='32' height='32' rx='6' class='b1'/><text x='170' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>44</text><rect x='230' y='34' width='32' height='32' rx='6' class='b1'/><text x='246' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>00</text><rect x='266' y='34' width='32' height='32' rx='6' class='b1'/><text x='282' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>01</text><rect x='302' y='34' width='32' height='32' rx='6' class='b1'/><text x='318' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>02</text><rect x='338' y='34' width='32' height='32' rx='6' class='b1'/><text x='354' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>03</text><rect x='374' y='34' width='32' height='32' rx='6' class='b1'/><text x='390' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>04</text><rect x='230' y='70' width='32' height='32' rx='6' class='b1'/><text x='246' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>10</text><rect x='266' y='70' width='32' height='32' rx='6' class='b2'/><text x='282' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>11</text><rect x='302' y='70' width='32' height='32' rx='6' class='b2'/><text x='318' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>12</text><rect x='338' y='70' width='32' height='32' rx='6' class='b2'/><text x='354' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>13</text><rect x='374' y='70' width='32' height='32' rx='6' class='b1'/><text x='390' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>14</text><rect x='230' y='106' width='32' height='32' rx='6' class='b1'/><text x='246' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>20</text><rect x='266' y='106' width='32' height='32' rx='6' class='b2'/><text x='282' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>21</text><rect x='302' y='106' width='32' height='32' rx='6' class='b2'/><text x='318' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>22</text><rect x='338' y='106' width='32' height='32' rx='6' class='b2'/><text x='354' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>23</text><rect x='374' y='106' width='32' height='32' rx='6' class='b1'/><text x='390' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>24</text><rect x='230' y='142' width='32' height='32' rx='6' class='b1'/><text x='246' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>30</text><rect x='266' y='142' width='32' height='32' rx='6' class='b2'/><text x='282' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>31</text><rect x='302' y='142' width='32' height='32' rx='6' class='b2'/><text x='318' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>32</text><rect x='338' y='142' width='32' height='32' rx='6' class='b2'/><text x='354' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>33</text><rect x='374' y='142' width='32' height='32' rx='6' class='b1'/><text x='390' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>34</text><rect x='230' y='178' width='32' height='32' rx='6' class='b1'/><text x='246' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>40</text><rect x='266' y='178' width='32' height='32' rx='6' class='b1'/><text x='282' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>41</text><rect x='302' y='178' width='32' height='32' rx='6' class='b1'/><text x='318' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>42</text><rect x='338' y='178' width='32' height='32' rx='6' class='b1'/><text x='354' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>43</text><rect x='374' y='178' width='32' height='32' rx='6' class='b1'/><text x='390' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>44</text><rect x='450' y='34' width='32' height='32' rx='6' class='b2'/><text x='466' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>1</text><rect x='486' y='34' width='32' height='32' rx='6' class='b2'/><text x='502' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>2</text><rect x='522' y='34' width='32' height='32' rx='6' class='b2'/><text x='538' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>3</text><rect x='558' y='34' width='32' height='32' rx='6' class='b2'/><text x='574' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>4</text><rect x='594' y='34' width='32' height='32' rx='6' class='b2'/><text x='610' y='54.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>5</text><rect x='450' y='70' width='32' height='32' rx='6' class='b3'/><text x='466' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>10</text><rect x='486' y='70' width='32' height='32' rx='6' class='b3'/><text x='502' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>9</text><rect x='522' y='70' width='32' height='32' rx='6' class='b3'/><text x='538' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>8</text><rect x='558' y='70' width='32' height='32' rx='6' class='b3'/><text x='574' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>7</text><rect x='594' y='70' width='32' height='32' rx='6' class='b3'/><text x='610' y='90.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>6</text><rect x='450' y='106' width='32' height='32' rx='6' class='b2'/><text x='466' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>11</text><rect x='486' y='106' width='32' height='32' rx='6' class='b2'/><text x='502' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>12</text><rect x='522' y='106' width='32' height='32' rx='6' class='b2'/><text x='538' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>13</text><rect x='558' y='106' width='32' height='32' rx='6' class='b2'/><text x='574' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>14</text><rect x='594' y='106' width='32' height='32' rx='6' class='b2'/><text x='610' y='126.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>15</text><rect x='450' y='142' width='32' height='32' rx='6' class='b3'/><text x='466' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>20</text><rect x='486' y='142' width='32' height='32' rx='6' class='b3'/><text x='502' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>19</text><rect x='522' y='142' width='32' height='32' rx='6' class='b3'/><text x='538' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>18</text><rect x='558' y='142' width='32' height='32' rx='6' class='b3'/><text x='574' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>17</text><rect x='594' y='142' width='32' height='32' rx='6' class='b3'/><text x='610' y='162.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>16</text><rect x='450' y='178' width='32' height='32' rx='6' class='b2'/><text x='466' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>21</text><rect x='486' y='178' width='32' height='32' rx='6' class='b2'/><text x='502' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>22</text><rect x='522' y='178' width='32' height='32' rx='6' class='b2'/><text x='538' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>23</text><rect x='558' y='178' width='32' height='32' rx='6' class='b2'/><text x='574' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>24</text><rect x='594' y='178' width='32' height='32' rx='6' class='b2'/><text x='610' y='198.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>25</text><text x='100' y='236' text-anchor='middle' class='mono' style='font-size:13px'>r == c</text><text x='100' y='256' text-anchor='middle' class='mono' style='font-size:13px'>r + c == n - 1</text><text x='320' y='236' text-anchor='middle' class='mono' style='font-size:13px'>r == 0 or r == rows-1</text><text x='320' y='256' text-anchor='middle' class='mono' style='font-size:13px'>or c == 0 or c == cols-1</text><text x='540' y='236' text-anchor='middle' class='mono' style='font-size:13px'>even row →</text><text x='540' y='256' text-anchor='middle' class='mono' style='font-size:13px'>odd row ←</text></g></svg>
<p>משמאל: בכל תא רשומים r ו-c, והאלכסון הראשי בירוק. האלכסון המשני בוורוד, וסכום האינדקסים בו תמיד 4. תא 22, באמצע, שייך לשני האלכסונים, אבל רק כשהגודל אי-זוגי. באמצע: המסגרת. מימין: סדר הביקור של נחש, עם השורות שרצות הפוך בוורוד.</p>`,
steps: [
`<b>צייר מטריצה קטנה</b> (3 על 3, או 3 על 4) וסמן את התאים שבשאלה. ליד כל אחד רשום r,c.`,
`<b>חפש את הכלל:</b> מה משותף לכולם? <code>r == c</code>? סכום קבוע? r או c בקצה?`,
`<b>החלט: לולאה אחת או שתיים.</b> אם בכל שורה יש תא אחד, מספיקה לולאה אחת. אחרת, סריקה כפולה עם <code>if</code>, או טווח מקוצר ל-c.`,
`<b>חפש תאים כפולים:</b> פינות במסגרת, התא האמצעי בשני האלכסונים, ומטריצה של שורה אחת (כל התאים גם למעלה וגם למטה).`,
`<b>בדוק</b> על גודל זוגי ועל גודל אי-זוגי, ועל 1 על 1.`],
example: `
<p class='ex-q'>פונקציה שמחזירה רשימה של כל איברי המטריצה לפי סדר הנחש.</p>
<pre class='code'>def snake(mat):
    result = []
    for r in range(len(mat)):
        if r % 2 == 0:
            for c in range(len(mat[r])):
                result.append(mat[r][c])
        else:
            for c in range(len(mat[r]) - 1, -1, -1):
                result.append(mat[r][c])
    return result

print(snake([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))
# [1, 2, 3, 6, 5, 4, 7, 8, 9]</pre>
<p>שים לב ל-<code>range(len(mat[r]) - 1, -1, -1)</code>: מתחילים מהאינדקס האחרון, ועוצרים <b>לפני</b> <code>-1</code>, כלומר ב-0. גוף הלולאה זהה בשני המקרים, ורק הסדר של c משתנה.</p>`,
mistake: `
<p><b>לספור פינות פעמיים:</b></p>
<pre class='code'>for c in range(cols):
    total += mat[0][c] + mat[rows - 1][c]
for r in range(rows):
    total += mat[r][0] + mat[r][cols - 1]    # corners counted again</pre>
<p>אפשר לתקן עם <code>range(1, rows - 1)</code>, אבל אז מטריצה של שורה אחת עדיין נספרת פעמיים. סריקה כפולה עם תנאי <code>or</code> אחד נכונה תמיד.</p>
<p><b>שתי לולאות לאלכסון:</b> <code>for r</code> בתוך <code>for c</code> עם <code>if r == c</code> עובד, אבל עובר על n² תאים במקום על n. במבחן בודקים גם יעילות.</p>
<p><b><code>n - i</code> במקום <code>n - 1 - i</code>:</b> כבר ב-i = 0 מקבלים עמודה n, ו-IndexError.</p>`,
patterns: `
<ul>
<li><b>מטלה 8 בקורס:</b> מקסימום על המסגרת ונחש עולה-יורד. אלה הכללים של היחידה הזו.</li>
<li><b>2024 Y שאלה 2</b> (סיבוב מטריצה במקום) דורשת לדעת לאן כל תא עובר, כלומר לכתוב כלל על r ו-c. נחזור לזה ב-4.5.</li>
<li><b>יעילות:</b> ב-2025 וב-2026 גם פתרון שעובד יכול לאבד נקודות אם הוא סורק הרבה יותר ממה שצריך. אלכסון בלולאה אחת הוא דוגמה טובה.</li>
</ul>`,
exercises: [
{id: `4.2.1`, level: 1, fn: true, title: `סכומי אלכסונים`, statement: `<code>diag_sums(mat)</code> מקבלת מטריצה ריבועית ומחזירה <b>שני ערכים</b>: סכום האלכסון הראשי וסכום האלכסון המשני. לולאה אחת בלבד.`,
io: `diag_sums([[1, 2, 3], [4, 5, 6], [7, 8, 10]])  →  (16, 15)`, starter: `def diag_sums(mat):
    pass
`,
tests: [{c: `diag_sums([[1, 2, 3], [4, 5, 6], [7, 8, 10]])`, out: `(16, 15)`}, {c: `diag_sums([[1, 2], [3, 5]])`, out: `(6, 5)`}, {c: `diag_sums([[9]])`, out: `(9, 9)`}, {c: `diag_sums([])`, out: `(0, 0)`}],
hints: [`בשורה i: התא הראשי הוא <code>mat[i][i]</code>. ומה העמודה של המשני?`, `<code>mat[i][n - 1 - i]</code>. שני צוברים באותה לולאה, ו-<code>return a, b</code>.`],
solution: `def diag_sums(mat):
    n = len(mat)
    main_sum = 0
    second_sum = 0
    for i in range(n):
        main_sum += mat[i][i]
        second_sum += mat[i][n - 1 - i]
    return main_sum, second_sum
`},
{id: `4.2.2`, level: 1, fn: true, title: `סכום המסגרת`, statement: `<code>frame_sum(mat)</code> מחזירה את סכום התאים שעל המסגרת: שורה ראשונה, שורה אחרונה, עמודה ראשונה ועמודה אחרונה. כל תא נספר פעם אחת. המטריצה לא בהכרח ריבועית.`,
io: `frame_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])  →  40     (all but 5)`, starter: `def frame_sum(mat):
    pass
`,
tests: [{c: `frame_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])`, out: `40`}, {c: `frame_sum([[1, 2, 3]])`, out: `6`}, {c: `frame_sum([[1], [2], [3]])`, out: `6`}, {c: `frame_sum([[5]])`, out: `5`}, {c: `frame_sum([[1, 1, 1, 1], [1, 9, 9, 1], [1, 1, 1, 1]])`, out: `10`}],
hints: [`סריקה כפולה רגילה, ובפנים <code>if</code> אחד עם ארבעה תנאים ו-<code>or</code>.`, `אם קיבלת 12 במקום 6 בבדיקה השנייה, סכמת כל צלע לחוד ולכן ספרת תאים פעמיים.`],
solution: `def frame_sum(mat):
    total = 0
    rows = len(mat)
    for r in range(rows):
        cols = len(mat[r])
        for c in range(cols):
            if r == 0 or r == rows - 1 or c == 0 or c == cols - 1:
                total += mat[r][c]
    return total
`},
{id: `4.2.3`, level: 2, fn: true, title: `האם משולשית עליונה`, statement: `<code>is_upper(mat)</code> מקבלת מטריצה ריבועית ומחזירה <code>True</code> אם כל התאים <b>מתחת</b> לאלכסון הראשי הם 0, כמו בסוף דירוג באלגברה לינארית. אחרת <code>False</code>.`,
io: `is_upper([[1, 2, 3], [0, 4, 5], [0, 0, 6]])  →  True
is_upper([[1, 2], [3, 4]])                   →  False`, starter: `def is_upper(mat):
    pass
`,
tests: [{c: `is_upper([[1, 2, 3], [0, 4, 5], [0, 0, 6]])`, out: `True`}, {c: `is_upper([[1, 2], [3, 4]])`, out: `False`}, {c: `is_upper([[0, 0], [0, 0]])`, out: `True`}, {c: `is_upper([[5]])`, out: `True`}, {c: `is_upper([[1, 2, 3], [0, 4, 5], [0, 7, 6]])`, out: `False`}],
hints: [`מתחת לאלכסון: <code>c &lt; r</code>. לכן בשורה r מספיק <code>for c in range(r)</code>.`, `"האם כולם": <code>return False</code> ברגע שנמצא תא שאינו 0, ו-<code>return True</code> אחרי שתי הלולאות.`],
solution: `def is_upper(mat):
    for r in range(len(mat)):
        for c in range(r):
            if mat[r][c] != 0:
                return False
    return True
`},
{id: `4.2.4`, level: 2, fn: true, title: `האם סימטרית`, statement: `<code>is_symmetric(mat)</code> מקבלת מטריצה ריבועית ומחזירה <code>True</code> אם היא סימטרית: <code>mat[r][c]</code> שווה ל-<code>mat[c][r]</code> לכל תא. בדקו כל זוג <b>פעם אחת</b> בלבד, ובלי לבנות מטריצה נוספת.`,
io: `is_symmetric([[1, 7, 3], [7, 4, 5], [3, 5, 6]])  →  True`, starter: `def is_symmetric(mat):
    pass
`,
tests: [{c: `is_symmetric([[1, 7, 3], [7, 4, 5], [3, 5, 6]])`, out: `True`}, {c: `is_symmetric([[1, 2], [3, 1]])`, out: `False`}, {c: `is_symmetric([[4]])`, out: `True`}, {c: `is_symmetric([[1, 7, 3], [7, 4, 5], [3, 0, 6]])`, out: `False`}],
hints: [`זו "רשימת מראה" (3.1.5) בשני ממדים: המראה היא האלכסון הראשי.`, `מספיק לעבור על התאים שמתחת לאלכסון (<code>range(r)</code>) ולהשוות כל אחד לתא שמולו.`],
solution: `def is_symmetric(mat):
    for r in range(len(mat)):
        for c in range(r):
            if mat[r][c] != mat[c][r]:
                return False
    return True
`},
{id: `4.2.5`, level: 2, fn: true, title: `נחש בעמודות`, statement: `<code>col_snake(mat)</code> מחזירה רשימה של כל האיברים לפי נחש <b>אנכי</b>: עמודה 0 מלמעלה למטה, עמודה 1 מלמטה למעלה, עמודה 2 שוב מלמעלה, וכן הלאה. כל השורות באותו אורך. למטריצה ריקה <code>[]</code>.`,
io: `col_snake([[1, 2, 3], [4, 5, 6]])  →  [1, 4, 5, 2, 3, 6]`, starter: `def col_snake(mat):
    pass
`,
tests: [{c: `col_snake([[1, 2, 3], [4, 5, 6]])`, out: `[1, 4, 5, 2, 3, 6]`}, {c: `col_snake([])`, out: `[]`}, {c: `col_snake([[1, 2, 3]])`, out: `[1, 2, 3]`}, {c: `col_snake([[1, 2], [3, 4], [5, 6]])`, out: `[1, 3, 5, 6, 4, 2]`}],
hints: [`מי בחוץ? עוברים עמודה אחרי עמודה, ולכן c.`, `הזוגיות של <b>c</b> קובעת את הכיוון של r: <code>range(rows)</code> או <code>range(rows - 1, -1, -1)</code>.`],
solution: `def col_snake(mat):
    if len(mat) == 0:
        return []
    rows = len(mat)
    result = []
    for c in range(len(mat[0])):
        if c % 2 == 0:
            for r in range(rows):
                result.append(mat[r][c])
        else:
            for r in range(rows - 1, -1, -1):
                result.append(mat[r][c])
    return result
`},
{id: `4.2.6`, level: 3, exam: true, fn: true, title: `טבעות (שני סעיפים)`, statement: `במטריצה ריבועית, טבעת 0 היא המסגרת, טבעת 1 היא המסגרת של מה שנשאר אחרי שמורידים את טבעת 0, וכן הלאה עד המרכז.<br><b>סעיף א':</b> <code>ring_sum(mat, k)</code> מחזירה את סכום התאים בטבעת k. מניחים ש-k חוקי.<br><b>סעיף ב':</b> <code>heaviest_ring(mat)</code> מחזירה את מספר הטבעת עם הסכום הגדול ביותר. בשוויון, החיצונית יותר. למטריצה ריקה <code>-1</code>. <b>חייב לקרוא לסעיף א'</b>.`,
io: `m = [[1, 1, 1, 1],
     [1, 5, 5, 1],
     [1, 5, 5, 1],
     [1, 1, 1, 1]]
ring_sum(m, 0)      →  12
ring_sum(m, 1)      →  20
heaviest_ring(m)    →  1`, starter: `def ring_sum(mat, k):
    pass


def heaviest_ring(mat):
    pass
`,
tests: [{pre: `m = [[1, 1, 1, 1], [1, 5, 5, 1], [1, 5, 5, 1], [1, 1, 1, 1]]`, c: `(ring_sum(m, 0), ring_sum(m, 1))`, out: `(12, 20)`}, {c: `ring_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1)`, out: `5`}, {pre: `m = [[1, 1, 1, 1], [1, 5, 5, 1], [1, 5, 5, 1], [1, 1, 1, 1]]`, c: `heaviest_ring(m)`, out: `1`}, {c: `heaviest_ring([[1, 1, 1], [1, 8, 1], [1, 1, 1]])`, out: `0`}, {c: `heaviest_ring([[-1, -1, -1], [-1, -3, -1], [-1, -1, -1]])`, out: `1`}, {c: `heaviest_ring([])`, out: `-1`}, {c: `heaviest_ring([[4]])`, out: `0`}],
hints: [`טבעת k היא מסגרת שמתחילה ב-k ונגמרת ב-<code>last = n - 1 - k</code>, גם בשורות וגם בעמודות. סורקים רק את <code>range(k, last + 1)</code>.`, `תא בתחום הזה שייך לטבעת אם <code>r == k or r == last or c == k or c == last</code>.`, `כמה טבעות יש? ל-n = 3 יש 2, ל-n = 4 יש 2, ל-n = 5 יש 3. הנוסחה: <code>(n + 1) // 2</code>.`],
solution: `def ring_sum(mat, k):
    last = len(mat) - 1 - k
    total = 0
    for r in range(k, last + 1):
        for c in range(k, last + 1):
            if r == k or r == last or c == k or c == last:
                total += mat[r][c]
    return total


def heaviest_ring(mat):
    n = len(mat)
    if n == 0:
        return -1
    best_k = 0
    best = ring_sum(mat, 0)
    for k in range(1, (n + 1) // 2):
        s = ring_sum(mat, k)
        if s > best:
            best = s
            best_k = k
    return best_k
`}],
quiz: [
{q: `מה יודפס?`, code: `mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
s = 0
for i in range(3):
    s += mat[i][2 - i]
print(s)`, options: [`15`, `18`, `12`, `45`], answer: 0, explain: `האלכסון המשני: 3 + 5 + 7 = 15.`},
{q: `כמה תאים יש על המסגרת של מטריצה 4 על 5?`, code: ``, options: [`18`, `14`, `20`, `12`], answer: 1, explain: `בסך הכול 20 תאים, ובפנים נשארים 2 על 3, כלומר 6. 20 - 6 = 14.`},
{q: `מה יודפס?`, code: `mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
s = 0
for r in range(3):
    for c in range(r):
        s += mat[r][c]
print(s)`, options: [`11`, `19`, `26`, `15`], answer: 1, explain: `<code>range(r)</code> נותן רק את מה שמתחת לאלכסון: 4, ואז 7 ו-8. ביחד 19. האלכסון עצמו לא נכלל.`},
{q: `מה יודפס?`, code: `row = [4, 5, 6]
res = []
for c in range(len(row) - 1, 0, -1):
    res.append(row[c])
print(res)`, options: [`[6, 5, 4]`, `[6, 5]`, `[5, 4]`, `[4, 5, 6]`], answer: 1, explain: `ה-stop הוא 0 והוא לא נכלל, ולכן האיבר הראשון חסר. כדי להגיע עד 0 כותבים <code>-1</code> ב-stop.`},
{q: `באיזו מטריצה ריבועית יש תא ששייך לשני האלכסונים?`, code: ``, options: [`בכל מטריצה`, `רק כשהגודל זוגי`, `רק כשהגודל אי-זוגי`, `אף פעם`], answer: 2, explain: `צריך <code>r == c</code> וגם <code>r + c == n - 1</code>, כלומר <code>2 * r == n - 1</code>. זה אפשרי רק כש-n אי-זוגי, ואז זה התא האמצעי.`}]},

{id: `4.3`, week: 4, title: `שכנים, כיוונים וגבולות`,
one: `לכל תא יש עד 8 שכנים. במקום לכתוב שמונה תנאים, מתארים כל כיוון כצעד קטן <code>(dr, dc)</code>, ולפני כל גישה בודקים שהתא החדש <b>באמת בתוך המטריצה</b>.`,
definition: `
<pre class='code'>def in_bounds(mat, r, c):
    return 0 &lt;= r &lt; len(mat) and 0 &lt;= c &lt; len(mat[r])

# the 8 neighbours of (r, c)
for dr in range(-1, 2):              # -1, 0, 1
    for dc in range(-1, 2):
        if dr == 0 and dc == 0:
            continue                 # the cell itself
        nr = r + dr
        nc = c + dc
        if in_bounds(mat, nr, nc):
            ... mat[nr][nc] ...

# walking in one direction until the edge
while in_bounds(mat, r, c):
    ... mat[r][c] ...
    r += dr
    c += dc</pre>
<ul>
<li><b>dr ו-dc הם ההזזה:</b> <code>(-1, 0)</code> למעלה, <code>(1, 0)</code> למטה, <code>(0, 1)</code> ימינה, <code>(0, -1)</code> שמאלה. שורה 0 היא למעלה, ולכן "למעלה" הוא <b>מינוס</b> 1.</li>
<li><b>שתי לולאות של -1, 0, 1</b> נותנות 9 צירופים. אחד מהם הוא התא עצמו, ועליו מדלגים. <code>continue</code> עובר ישר לסיבוב הבא של הלולאה.</li>
<li><b>למה <code>in_bounds</code> היא פונקציה?</b> כי בודקים גבולות בכל שאלה כזו, לפעמים פעמיים. פעם אחת נכונה, וגמרנו.</li>
<li><b>הסדר בתוך <code>and</code> חשוב:</b> פייתון בודק משמאל לימין ועוצר בשקר הראשון. לכן <code>len(mat[r])</code> מחושב רק אחרי שידוע ש-r חוקי. מאותה סיבה כותבים <code>in_bounds(...) and mat[nr][nc] == x</code>, ולא להפך.</li>
<li><b>רק 4 שכנים?</b> אותו קוד, עם רשימת כיוונים: <code>for d in [[-1, 0], [1, 0], [0, -1], [0, 1]]</code>, ואז <code>r + d[0]</code> ו-<code>c + d[1]</code>.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 272' class='viz' role='img' aria-label='שמונת השכנים של תא, ותא פינתי שחמישה משכניו מחוץ למטריצה'><g direction='ltr'><text x='150' y='20' text-anchor='middle' class='mono' style='font-size:13px'>(r, c) = (2, 2)</text><text x='490' y='20' text-anchor='middle' class='mono' style='font-size:13px'>(r, c) = (0, 0)</text><rect x='22' y='32' width='48' height='48' rx='6' class='b2'/><text x='46' y='60.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='74' y='32' width='48' height='48' rx='6' class='b2'/><text x='98' y='60.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='126' y='32' width='48' height='48' rx='6' class='b2'/><text x='150' y='60.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='178' y='32' width='48' height='48' rx='6' class='b2'/><text x='202' y='60.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='230' y='32' width='48' height='48' rx='6' class='b2'/><text x='254' y='60.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='22' y='84' width='48' height='48' rx='6' class='b2'/><text x='46' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='74' y='84' width='48' height='48' rx='6' class='b3'/><text x='98' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>-1,-1</text><rect x='126' y='84' width='48' height='48' rx='6' class='b3'/><text x='150' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>-1,0</text><rect x='178' y='84' width='48' height='48' rx='6' class='b3'/><text x='202' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>-1,+1</text><rect x='230' y='84' width='48' height='48' rx='6' class='b2'/><text x='254' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='22' y='136' width='48' height='48' rx='6' class='b2'/><text x='46' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='74' y='136' width='48' height='48' rx='6' class='b3'/><text x='98' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,-1</text><rect x='126' y='136' width='48' height='48' rx='6' class='b1'/><text x='150' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,0</text><rect x='178' y='136' width='48' height='48' rx='6' class='b3'/><text x='202' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,+1</text><rect x='230' y='136' width='48' height='48' rx='6' class='b2'/><text x='254' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='22' y='188' width='48' height='48' rx='6' class='b2'/><text x='46' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='74' y='188' width='48' height='48' rx='6' class='b3'/><text x='98' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>+1,-1</text><rect x='126' y='188' width='48' height='48' rx='6' class='b3'/><text x='150' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>+1,0</text><rect x='178' y='188' width='48' height='48' rx='6' class='b3'/><text x='202' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>+1,+1</text><rect x='230' y='188' width='48' height='48' rx='6' class='b2'/><text x='254' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'></text><rect x='362' y='32' width='48' height='48' rx='6' fill='none' stroke='var(--bad)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='386' y='60' text-anchor='middle' class='mono' style='font-size:12px'>-1,-1</text><rect x='414' y='32' width='48' height='48' rx='6' fill='none' stroke='var(--bad)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='438' y='60' text-anchor='middle' class='mono' style='font-size:12px'>-1,0</text><rect x='466' y='32' width='48' height='48' rx='6' fill='none' stroke='var(--bad)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='490' y='60' text-anchor='middle' class='mono' style='font-size:12px'>-1,1</text><rect x='362' y='84' width='48' height='48' rx='6' fill='none' stroke='var(--bad)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='386' y='112' text-anchor='middle' class='mono' style='font-size:12px'>0,-1</text><rect x='414' y='84' width='48' height='48' rx='6' class='b1'/><text x='438' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,0</text><rect x='466' y='84' width='48' height='48' rx='6' class='b3'/><text x='490' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,1</text><rect x='518' y='84' width='48' height='48' rx='6' class='b2'/><text x='542' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,2</text><rect x='570' y='84' width='48' height='48' rx='6' class='b2'/><text x='594' y='112.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>0,3</text><rect x='362' y='136' width='48' height='48' rx='6' fill='none' stroke='var(--bad)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='386' y='164' text-anchor='middle' class='mono' style='font-size:12px'>1,-1</text><rect x='414' y='136' width='48' height='48' rx='6' class='b3'/><text x='438' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>1,0</text><rect x='466' y='136' width='48' height='48' rx='6' class='b3'/><text x='490' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>1,1</text><rect x='518' y='136' width='48' height='48' rx='6' class='b2'/><text x='542' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>1,2</text><rect x='570' y='136' width='48' height='48' rx='6' class='b2'/><text x='594' y='164.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>1,3</text><rect x='414' y='188' width='48' height='48' rx='6' class='b2'/><text x='438' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>2,0</text><rect x='466' y='188' width='48' height='48' rx='6' class='b2'/><text x='490' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>2,1</text><rect x='518' y='188' width='48' height='48' rx='6' class='b2'/><text x='542' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>2,2</text><rect x='570' y='188' width='48' height='48' rx='6' class='b2'/><text x='594' y='216.2' font-size='12' text-anchor='middle' class='mono' style='font-size:12px'>2,3</text><text x='150' y='262' text-anchor='middle' class='mono' style='font-size:13px'>dr, dc</text><text x='490' y='262' text-anchor='middle' class='mono' style='font-size:13px'>5 of 8 are outside</text></g></svg>
<p>משמאל: תא פנימי עם כל 8 השכנים, ובכל אחד ההזזה dr, dc. מימין: תא פינתי. חמישה מהשכנים שלו לא קיימים (מסגרת מקווקוות), ולכולם יש אינדקס <code>-1</code>. פייתון <b>לא</b> ייתן שגיאה על <code>mat[-1][0]</code>: הוא ייקח את השורה האחרונה. לכן הבדיקה חובה.</p>`,
steps: [
`<b>כתוב <code>in_bounds</code></b> (או העתק אותה מדף העזר). זו פונקציית העזר הראשונה בכל שאלת שכנים.`,
`<b>4 או 8?</b> "סמוך אופקית או אנכית" → 4. "גם באלכסון" או "מכל הכיוונים" → 8.`,
`<b>חשב את התא החדש למשתנים</b> <code>nr</code>, <code>nc</code>. אל תשנה את r ו-c עצמם, כי צריך אותם לשכן הבא.`,
`<b>קודם גבולות, אחר כך ערך.</b> ורק אז סופרים, אוספים או משווים.`,
`<b>בדוק תא פינתי, תא בקצה ותא פנימי.</b> שלושה מקרים שונים, ורק הפנימי עובד גם בלי בדיקת גבולות.`],
example: `
<p class='ex-q'>כמה מהשכנים (עד 8) של תא נתון גדולים ממנו?</p>
<pre class='code'>def in_bounds(mat, r, c):
    return 0 &lt;= r &lt; len(mat) and 0 &lt;= c &lt; len(mat[r])

def count_bigger(mat, r, c):
    count = 0
    for dr in range(-1, 2):
        for dc in range(-1, 2):
            nr = r + dr
            nc = c + dc
            if in_bounds(mat, nr, nc) and mat[nr][nc] &gt; mat[r][c]:
                count += 1
    return count

m = [[5, 1, 8],
     [2, 4, 9],
     [7, 3, 6]]
print(count_bigger(m, 1, 1))   # 5    (5, 8, 9, 7, 6)
print(count_bigger(m, 0, 0))   # 0    (neighbours: 1, 2, 4)</pre>
<p>כאן לא היה צורך לדלג על התא עצמו, כי הוא לא גדול מעצמו. אבל אם השאלה הייתה "כמה שווים לו", הוא היה נספר בטעות. כשיש ספק, מדלגים.</p>`,
mistake: `
<p><b>לסמוך על IndexError:</b> הקוד בלי בדיקת גבולות נופל רק מימין ולמטה. משמאל ולמעלה הוא ממשיך בשקט עם אינדקס שלילי:</p>
<pre class='code'>m = [[5, 1], [2, 9]]
m[0 - 1][0]        # 2   this is the LAST row, not "above"</pre>
<p><b>לבדוק ערך לפני גבולות:</b> <code>if mat[nr][nc] == x and in_bounds(mat, nr, nc)</code> קורס לפני שהבדיקה הגיעה.</p>
<p><b>לשנות את r בתוך לולאת הכיוונים:</b> <code>r = r + dr</code> מזיז את המרכז, והשכן הבא מחושב מהמקום הלא נכון. משתמשים ב-<code>nr</code>.</p>`,
patterns: `
<ul>
<li><b>2024 X שאלה 2 (30 נק'):</b> האם רצף מתחיל בתא נתון באחד מ-8 כיוונים, ואז כל התאים שבהם הוא מתחיל. סעיף א' הוא לולאת הכיוונים מכאן, וסעיף ב' הוא סריקה שקוראת לו.</li>
<li><b>בדיקת גבולות</b> היא מה שמבדיל שם בין ניקוד מלא לחלקי: הדוגמה בשאלון עובדת גם בלעדיה, והבדיקות לא.</li>
<li><b>הולכים בכיוון עד הקצה</b> (תרגיל 4.3.5) הוא הבסיס לכל שאלה על רצף באורך כלשהו.</li>
</ul>`,
exercises: [
{id: `4.3.1`, level: 1, fn: true, title: `בתוך הגבולות`, statement: `<code>in_bounds(mat, r, c)</code> מחזירה <code>True</code> אם קיים במטריצה תא בשורה r ובעמודה c. אינדקס שלילי נחשב <b>מחוץ</b> למטריצה. הפונקציה צריכה לעבוד גם על מטריצה ריקה. בלי <code>if</code>.`,
io: `in_bounds([[1, 2, 3], [4, 5, 6]], 1, 2)   →  True
in_bounds([[1, 2, 3], [4, 5, 6]], 2, 0)   →  False
in_bounds([[1, 2, 3], [4, 5, 6]], -1, 0)  →  False`, starter: `def in_bounds(mat, r, c):
    pass
`,
tests: [{c: `in_bounds([[1, 2, 3], [4, 5, 6]], 1, 2)`, out: `True`}, {c: `in_bounds([[1, 2, 3], [4, 5, 6]], 2, 0)`, out: `False`}, {c: `in_bounds([[1, 2, 3], [4, 5, 6]], -1, 0)`, out: `False`}, {c: `in_bounds([[1, 2, 3], [4, 5, 6]], 0, 3)`, out: `False`}, {c: `in_bounds([[1, 2, 3], [4, 5, 6]], 0, -1)`, out: `False`}, {c: `in_bounds([], 0, 0)`, out: `False`}],
hints: [`השוואה משורשרת: <code>0 &lt;= r &lt; len(mat)</code>. ואותו דבר ל-c.`, `בודקים את r <b>ראשון</b>. אם הוא לא חוקי, <code>and</code> עוצר ו-<code>len(mat[r])</code> לא מחושב בכלל.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])
`},
{id: `4.3.2`, level: 1, fn: true, title: `סכום הצלב`, statement: `<code>cross_sum(mat, r, c)</code> מחזירה את סכום השכנים של התא (r, c) למעלה, למטה, מימין ומשמאל, רק אלה שקיימים. התא עצמו לא נכלל. מניחים שהתא חוקי.`,
io: `cross_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1)  →  20
cross_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 0, 0)  →  6`, starter: `def cross_sum(mat, r, c):
    pass
`,
tests: [{c: `cross_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1)`, out: `20`}, {c: `cross_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 0, 0)`, out: `6`}, {c: `cross_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 2, 1)`, out: `21`}, {c: `cross_sum([[9]], 0, 0)`, out: `0`}, {c: `cross_sum([[1, 2, 3]], 0, 2)`, out: `2`}],
hints: [`כתבו קודם את <code>in_bounds</code> מהתרגיל הקודם.`, `<code>for d in [[-1, 0], [1, 0], [0, -1], [0, 1]]</code>, ובפנים <code>nr = r + d[0]</code>, <code>nc = c + d[1]</code>.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])

def cross_sum(mat, r, c):
    total = 0
    for d in [[-1, 0], [1, 0], [0, -1], [0, 1]]:
        nr = r + d[0]
        nc = c + d[1]
        if in_bounds(mat, nr, nc):
            total += mat[nr][nc]
    return total
`},
{id: `4.3.3`, level: 2, fn: true, title: `רשימת השכנים`, statement: `<code>neighbors(mat, r, c)</code> מחזירה רשימה של <b>ערכי</b> כל השכנים הקיימים של התא (עד 8, כולל אלכסונים), בלי התא עצמו. הסדר: שורה אחרי שורה מלמעלה, ובכל שורה משמאל לימין.`,
io: `neighbors([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1)  →  [1, 2, 3, 4, 6, 7, 8, 9]
neighbors([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 0, 2)  →  [2, 5, 6]`, starter: `def neighbors(mat, r, c):
    pass
`,
tests: [{c: `neighbors([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1)`, out: `[1, 2, 3, 4, 6, 7, 8, 9]`}, {c: `neighbors([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 0, 2)`, out: `[2, 5, 6]`}, {c: `neighbors([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 2, 1)`, out: `[4, 5, 6, 7, 9]`}, {c: `neighbors([[5]], 0, 0)`, out: `[]`}, {c: `neighbors([[3, 3], [3, 3]], 1, 1)`, out: `[3, 3, 3]`}],
hints: [`dr בחוץ ו-dc בפנים, שניהם <code>range(-1, 2)</code>. הסדר יוצא נכון מעצמו.`, `מדלגים על התא עצמו לפי <b>ההזזה</b> (<code>dr == 0 and dc == 0</code>), לא לפי הערך. בבדיקה האחרונה כל הערכים שווים.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])

def neighbors(mat, r, c):
    result = []
    for dr in range(-1, 2):
        for dc in range(-1, 2):
            if dr == 0 and dc == 0:
                continue
            if in_bounds(mat, r + dr, c + dc):
                result.append(mat[r + dr][c + dc])
    return result
`},
{id: `4.3.4`, level: 2, fn: true, title: `פסגות במטריצה`, statement: `"פסגה" היא תא שגדול ממש מ<b>כל</b> השכנים הקיימים שלו (עד 8). <code>find_peaks(mat)</code> מחזירה רשימה של המיקומים <code>[r, c]</code> של כל הפסגות, לפי סדר הסריקה.`,
io: `find_peaks([[9, 1, 2], [3, 4, 8], [5, 2, 6]])  →  [[0, 0], [1, 2], [2, 0]]`, starter: `def find_peaks(mat):
    pass
`,
tests: [{c: `find_peaks([[9, 1, 2], [3, 4, 8], [5, 2, 6]])`, out: `[[0, 0], [1, 2], [2, 0]]`}, {c: `find_peaks([[1, 1], [1, 1]])`, out: `[]`}, {c: `find_peaks([[7]])`, out: `[[0, 0]]`}, {c: `find_peaks([[1, 2, 3]])`, out: `[[0, 2]]`}, {c: `find_peaks([])`, out: `[]`}],
hints: [`פונקציית עזר לתא אחד: <code>is_peak(mat, r, c)</code>. אפשר להשתמש ב-<code>neighbors</code> מהתרגיל הקודם, ואז אין בה בכלל אינדקסים של שכנים.`, `<code>for x in neighbors(mat, r, c): if x &gt;= mat[r][c]: return False</code>, ואחרי הלולאה <code>return True</code>.`, `הפונקציה הראשית: סריקה כפולה, ו-<code>result.append([r, c])</code>.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])

def is_peak(mat, r, c):
    for dr in range(-1, 2):
        for dc in range(-1, 2):
            if dr == 0 and dc == 0:
                continue
            if in_bounds(mat, r + dr, c + dc) and mat[r + dr][c + dc] >= mat[r][c]:
                return False
    return True

def find_peaks(mat):
    result = []
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if is_peak(mat, r, c):
                result.append([r, c])
    return result
`},
{id: `4.3.5`, level: 2, fn: true, title: `הולכים בכיוון`, statement: `<code>ray_length(mat, r, c, dr, dc)</code> מתחילה בתא (r, c) והולכת בכל צעד <code>(dr, dc)</code>. היא מחזירה כמה תאים ברצף, <b>כולל הראשון</b>, שווים לערך של תא ההתחלה, עד שמגיעים לערך אחר או לקצה. מניחים שתא ההתחלה חוקי ושהכיוון אינו (0, 0).`,
io: `m = [[4, 4, 4, 1],
     [2, 4, 2, 2],
     [3, 0, 4, 4]]
ray_length(m, 0, 0, 0, 1)  →  3     (right)
ray_length(m, 0, 0, 1, 1)  →  3     (diagonal)
ray_length(m, 0, 0, 1, 0)  →  1     (down)`, starter: `def ray_length(mat, r, c, dr, dc):
    pass
`,
tests: [{pre: `m = [[4, 4, 4, 1], [2, 4, 2, 2], [3, 0, 4, 4]]`, c: `ray_length(m, 0, 0, 0, 1)`, out: `3`}, {pre: `m = [[4, 4, 4, 1], [2, 4, 2, 2], [3, 0, 4, 4]]`, c: `ray_length(m, 0, 0, 1, 1)`, out: `3`}, {pre: `m = [[4, 4, 4, 1], [2, 4, 2, 2], [3, 0, 4, 4]]`, c: `ray_length(m, 0, 0, 1, 0)`, out: `1`}, {c: `ray_length([[5, 5], [5, 5]], 0, 0, -1, 0)`, out: `1`}, {c: `ray_length([[5, 5], [5, 5]], 1, 1, -1, -1)`, out: `2`}, {c: `ray_length([[5, 5, 5]], 0, 2, 0, -1)`, out: `3`}],
hints: [`לא יודעים מראש כמה צעדים, ולכן <code>while</code>. שומרים את הערך ההתחלתי במשתנה לפני שזזים.`, `התנאי: <code>while in_bounds(mat, r, c) and mat[r][c] == value</code>. קודם גבולות.`, `הבדיקה הרביעית הולכת למעלה משורה 0. אם קיבלת יותר מ-1, נכנסת לשורה <code>-1</code>.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])

def ray_length(mat, r, c, dr, dc):
    value = mat[r][c]
    count = 0
    while in_bounds(mat, r, c) and mat[r][c] == value:
        count += 1
        r += dr
        c += dc
    return count
`},
{id: `4.3.6`, level: 3, exam: true, fn: true, title: `מפת מוקשים (שני סעיפים)`, statement: `לוח מוקשים הוא מטריצה שבה 1 הוא מוקש ו-0 הוא תא ריק.<br><b>סעיף א':</b> <code>count_mines(board, r, c)</code> מחזירה כמה מוקשים יש ב-8 השכנים של התא (r, c), בלי התא עצמו. מניחים שהתא חוקי.<br><b>סעיף ב':</b> <code>mine_map(board)</code> מחזירה מטריצה <b>חדשה</b> באותו גודל: במקום של מוקש יופיע <code>-1</code>, ובכל תא אחר מספר המוקשים סביבו. אסור לשנות את board. <b>חייב לקרוא לסעיף א'</b>.`,
io: `b = [[1, 0, 0],
     [0, 0, 1]]
count_mines(b, 0, 1)  →  2
mine_map(b)           →  [[-1, 2, 1], [1, 2, -1]]`, starter: `def count_mines(board, r, c):
    pass


def mine_map(board):
    pass
`,
tests: [{c: `count_mines([[1, 0, 0], [0, 0, 1]], 0, 1)`, out: `2`}, {c: `count_mines([[1, 1], [1, 1]], 0, 0)`, out: `3`}, {c: `count_mines([[0, 0, 0], [0, 0, 0], [1, 1, 1]], 0, 1)`, out: `0`}, {pre: `b = [[1, 0, 0], [0, 0, 1]]`, c: `(mine_map(b), b)`, out: `([[-1, 2, 1], [1, 2, -1]], [[1, 0, 0], [0, 0, 1]])`}, {c: `mine_map([[0, 0], [0, 0]])`, out: `[[0, 0], [0, 0]]`}, {c: `mine_map([[1, 1, 1], [1, 0, 1], [1, 1, 1]])`, out: `[[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]]`}, {c: `mine_map([])`, out: `[]`}],
hints: [`סעיף א': מוקש הוא 1, ולכן אפשר פשוט לסכום את השכנים. לא לשכוח לדלג על התא עצמו.`, `הבדיקה השלישית: אם קיבלת 3 במקום 0, שורה 0 "ראתה" את השורה האחרונה דרך אינדקס <code>-1</code>.`, `סעיף ב': בונים מטריצה חדשה כמו ב-4.1.2. בכל תא: אם <code>board[r][c] == 1</code> מוסיפים <code>-1</code>, אחרת את התוצאה של סעיף א'.`],
solution: `def in_bounds(mat, r, c):
    return 0 <= r < len(mat) and 0 <= c < len(mat[r])


def count_mines(board, r, c):
    count = 0
    for dr in range(-1, 2):
        for dc in range(-1, 2):
            if dr == 0 and dc == 0:
                continue
            if in_bounds(board, r + dr, c + dc):
                count += board[r + dr][c + dc]
    return count


def mine_map(board):
    result = []
    for r in range(len(board)):
        row = []
        for c in range(len(board[r])):
            if board[r][c] == 1:
                row.append(-1)
            else:
                row.append(count_mines(board, r, c))
        result.append(row)
    return result
`}],
quiz: [
{q: `מה יודפס?`, code: `mat = [[1, 2], [3, 4], [5, 6]]
r = 0
c = 1
print(mat[r - 1][c])`, options: [`IndexError`, `2`, `6`, `4`], answer: 2, explain: `<code>mat[-1]</code> הוא השורה האחרונה, <code>[5, 6]</code>. אין שגיאה, ולכן בלי בדיקת גבולות הבאג שקט.`},
{q: `כמה שכנים (כולל אלכסונים) יש לתא שנמצא על המסגרת של מטריצה 4 על 4, אבל לא בפינה?`, code: ``, options: [`3`, `4`, `5`, `8`], answer: 2, explain: `מתוך 8, שלושה נופלים מחוץ לצלע שעליה הוא יושב. נשארים 5. לתא פינתי יש 3.`},
{q: `מה יודפס?`, code: `count = 0
for dr in range(-1, 2):
    for dc in range(-1, 2):
        if dr == 0 or dc == 0:
            continue
        count += 1
print(count)`, options: [`8`, `4`, `9`, `5`], answer: 1, explain: `כאן כתוב <code>or</code>, לא <code>and</code>. לכן מדלגים על כל השורה והעמודה של המרכז, ונשארים רק 4 האלכסונים.`},
{q: `מה יקרה?`, code: `mat = [[1, 2], [3, 4]]
r = 2
c = 0
if mat[r][c] == 3 and r < len(mat):
    print("yes")
else:
    print("no")`, options: [`yes`, `no`, `IndexError`, `לא יודפס כלום`], answer: 2, explain: `פייתון בודק משמאל לימין, ולכן ניגש ל-<code>mat[2]</code> לפני שבדק ש-r חוקי. הסדר הנכון: קודם <code>r &lt; len(mat)</code>.`},
{q: `תא נמצא ב-(3, 2). מה המיקום אחרי צעד אחד עם dr = -1, dc = 1?`, code: ``, options: [`(2, 3): למעלה וימינה`, `(4, 1): למטה ושמאלה`, `(2, 1): למעלה ושמאלה`, `(4, 3): למטה וימינה`], answer: 0, explain: `שורה קטנה ב-1 (למעלה) ועמודה גדלה ב-1 (ימינה).`}]},

{id: `4.4`, week: 4, title: `סריקה רציפה ורשימות באורכים שונים`,
one: `אפשר להסתכל על מטריצה כאילו היא <b>רשימה אחת ארוכה</b> שנחתכה לשורות: אחרי סוף שורה ממשיכים לתחילת הבאה. וכשהשורות באורכים שונים, הכול עובד אותו דבר, כל עוד שואלים כל שורה לאורך <b>שלה</b>.`,
definition: `
<pre class='code'>mat = [[5, 1], [7, 7, 7, 2], [], [2, 9, 4]]

for r in range(len(mat)):
    for c in range(len(mat[r])):      # len of THIS row, not mat[0]
        ... mat[r][c] ...

# equal rows: position ↔ running number k
k = r * cols + c
r = k // cols
c = k % cols

# rows of different lengths: position → k
k = c
for i in range(r):
    k += len(mat[i])          # all the full rows above

# a value that survives from row to row
prev = None                   # BEFORE both loops
for r in range(len(mat)):
    for c in range(len(mat[r])):
        if mat[r][c] == prev: ...
        prev = mat[r][c]</pre>
<ul>
<li><b><code>len(mat[r])</code> תמיד נכון.</b> <code>len(mat[0])</code> נכון רק כשכל השורות שוות. אם תתרגל לכתוב תמיד את הראשון, השאלה הזו לא תפתיע אותך.</li>
<li><b>שורה ריקה</b> היא מקרה חוקי: הלולאה הפנימית פשוט לא רצה, וממשיכים לשורה הבאה.</li>
<li><b>מספר רציף k</b> סופר כמה תאים עברנו לפני התא. בשורות שוות זה בדיוק פירוק עם <code>//</code> ו-<code>%</code>, כמו שעות ודקות (0.2).</li>
<li><b>ממספר רציף לתא בשורות לא שוות:</b> אין נוסחה. מחסירים מ-k את אורך השורה הראשונה, אחר כך השנייה, עד שמה שנשאר קטן מאורך השורה הנוכחית. מה שנשאר הוא העמודה.</li>
<li><b>לא לאפס בין שורות:</b> כשרצף יכול להמשיך משורה לשורה, המשתנים (<code>prev</code>, <code>cur</code>, סכום) מאותחלים לפני <b>שתי</b> הלולאות. בדיוק להפך מסכום של שורה.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 244' class='viz' role='img' aria-label='רשימת רשימות באורכים שונים עם מספור רציף של התאים'><g direction='ltr'><text x='280' y='200' text-anchor='middle' class='mono' style='font-size:11px'>8</text><text x='210' y='200' text-anchor='middle' class='mono' style='font-size:11px'>7</text><text x='140' y='200' text-anchor='middle' class='mono' style='font-size:11px'>6</text><text x='350' y='88' text-anchor='middle' class='mono' style='font-size:11px'>5</text><text x='280' y='88' text-anchor='middle' class='mono' style='font-size:11px'>4</text><text x='210' y='88' text-anchor='middle' class='mono' style='font-size:11px'>3</text><text x='140' y='88' text-anchor='middle' class='mono' style='font-size:11px'>2</text><text x='210' y='32' text-anchor='middle' class='mono' style='font-size:11px'>1</text><text x='140' y='32' text-anchor='middle' class='mono' style='font-size:11px'>0</text><text x='40' y='50' text-anchor='middle' class='mono' style='font-size:13px'>r = 0</text><rect x='84' y='20' width='46' height='46' rx='6' class='b2'/><text x='107' y='49.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>5</text><rect x='154' y='20' width='46' height='46' rx='6' class='b2'/><text x='177' y='49.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>1</text><text x='40' y='106' text-anchor='middle' class='mono' style='font-size:13px'>r = 1</text><rect x='84' y='76' width='46' height='46' rx='6' class='b2'/><text x='107' y='105.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='154' y='76' width='46' height='46' rx='6' class='b2'/><text x='177' y='105.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='224' y='76' width='46' height='46' rx='6' class='b2'/><text x='247' y='105.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='294' y='76' width='46' height='46' rx='6' class='b2'/><text x='317' y='105.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>2</text><text x='40' y='162' text-anchor='middle' class='mono' style='font-size:13px'>r = 2</text><text x='90' y='162' text-anchor='start' class='mono' style='font-size:13px'>[ ]   empty row</text><text x='40' y='218' text-anchor='middle' class='mono' style='font-size:13px'>r = 3</text><rect x='84' y='188' width='46' height='46' rx='6' class='b1'/><text x='107' y='217.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>2</text><rect x='154' y='188' width='46' height='46' rx='6' class='b2'/><text x='177' y='217.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>9</text><rect x='224' y='188' width='46' height='46' rx='6' class='b2'/><text x='247' y='217.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>4</text><text x='400' y='50' text-anchor='start' class='mono' style='font-size:13px'>len(mat)     → 4</text><text x='400' y='80' text-anchor='start' class='mono' style='font-size:13px'>len(mat[r])  → 2, 4, 0, 3</text><text x='400' y='124' text-anchor='start' class='mono' style='font-size:13px'>mat[3][0] = 2</text><text x='400' y='150' text-anchor='start' class='mono' style='font-size:13px'>k = 2 + 4 + 0 + 0 = 6</text></g></svg>
<p>המספר הקטן ליד כל תא הוא המספר הרציף שלו. התא הירוק נמצא ב-<code>mat[3][0]</code>, ולפניו יש 2 + 4 + 0 תאים, ולכן המספר שלו הוא 6. שים לב שהערך 2 מופיע שם וגם בתא שלפניו (מספר 5): בסריקה רציפה הם <b>צמודים</b>, למרות שביניהם סוף שורה ושורה ריקה.</p>`,
steps: [
`<b>זהה שזו סריקה רציפה:</b> "משמאל לימין ומלמעלה למטה", "ממשיכים לשורה הבאה", "אינדקס רציף", או רשימות באורכים שונים.`,
`<b>כתוב את הסריקה הכפולה</b> עם <code>len(mat[r])</code>.`,
`<b>שאל על כל משתנה: הוא שייך לשורה או לכל הסריקה?</b> של שורה → מאתחלים בפנים. של כל הסריקה → לפני שתי הלולאות.`,
`<b>צריך להתחיל או לעצור באמצע?</b> מונה רציף <code>k</code> שגדל ב-1 בכל תא, ותנאי עליו. פשוט יותר מלחשב שורת התחלה ושורת סוף.`,
`<b>בדוק:</b> שורה ריקה בהתחלה, באמצע ובסוף, ורצף שחוצה שורה.`],
example: `
<p class='ex-q'>כמה פעמים, בסריקה רציפה, איבר שווה לאיבר שלפניו? (גם אם הקודם היה בסוף השורה הקודמת.)</p>
<pre class='code'>def count_repeats(mat):
    count = 0
    prev = None                    # nothing before the first cell
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if mat[r][c] == prev:
                count += 1
            prev = mat[r][c]       # in every round, not only on a match
    return count

print(count_repeats([[5, 1], [7, 7, 7, 2], [], [2, 9, 4]]))   # 3</pre>
<p>שני זוגות של 7 בתוך שורה 1, ועוד זוג אחד של 2 שחוצה את השורה הריקה. אי אפשר לכתוב כאן <code>mat[r][c - 1]</code>, כי בתחילת שורה הקודם נמצא בשורה אחרת. <code>prev</code> פותר את זה בלי לחשב איפה הוא.</p>`,
mistake: `
<p><b>למדוד את כולם לפי השורה הראשונה:</b></p>
<pre class='code'>for c in range(len(mat[0])):    # rows: 2, 4, 0, 3 cells
    ... mat[r][c] ...           # misses cells in row 1, crashes on row 2</pre>
<p><b>לאתחל את הרצף בתוך הלולאה החיצונית:</b> אם <code>prev = None</code> כתוב אחרי <code>for r</code>, הוא מתאפס בכל שורה, והרצפים שחוצים שורות נעלמים.</p>
<p><b><code>mat[r][c - 1]</code> כש-c = 0:</b> זה <code>mat[r][-1]</code>, התא האחרון של <b>אותה</b> שורה. שוב הבאג השקט של 3.2.</p>`,
patterns: `
<ul>
<li><b>שלושה מארבעת השאלונים האחרונים:</b> 2025 X (מספר רציף לשורה ועמודה), 2025 Y (סכום בין שני מיקומים, וקטעים בין אפסים) ו-2026 Y (רצפים עוקבים שחוצים שורות). זו התבנית השכיחה ביותר בשאלה 3.</li>
<li><b>"אסור לשנות את הרשימות"</b> (2025 X): לא מרפדים שורות קצרות באפסים כדי שיהיו שוות.</li>
<li><b>לשטח לרשימה אחת</b> ואז לפתור כמו בפרק 3 הוא פתרון לגיטימי כשהשאלה לא אוסרת מבנה עזר. כשהיא אוסרת, או כשצריך להחזיר שורה ועמודה, עובדים עם הסריקה עצמה.</li>
</ul>`,
exercises: [
{id: `4.4.1`, level: 1, fn: true, title: `שיטוח`, statement: `<code>flatten(mat)</code> מקבלת רשימת רשימות, אולי באורכים שונים, ומחזירה רשימה <b>חדשה</b> אחת של כל האיברים לפי הסריקה הרציפה.`,
io: `flatten([[5, 1], [7, 7, 7, 2], [], [2]])  →  [5, 1, 7, 7, 7, 2, 2]`, starter: `def flatten(mat):
    pass
`,
tests: [{c: `flatten([[5, 1], [7, 7, 7, 2], [], [2]])`, out: `[5, 1, 7, 7, 7, 2, 2]`}, {c: `flatten([])`, out: `[]`}, {c: `flatten([[], []])`, out: `[]`}, {pre: `m = [[1], [2, 3]]`, c: `(flatten(m), m)`, out: `([1, 2, 3], [[1], [2, 3]])`}],
hints: [`<code>for row in mat</code>, ובפנים <code>for x in row</code>. האורך לא מעניין בכלל.`, `<code>result</code> אחד לכל הסריקה, ולכן הוא מאותחל לפני שתי הלולאות.`],
solution: `def flatten(mat):
    result = []
    for row in mat:
        for x in row:
            result.append(x)
    return result
`},
{id: `4.4.2`, level: 1, fn: true, title: `המספר הרציף של תא`, statement: `<code>flat_index(mat, r, c)</code> מחזירה כמה תאים באים לפני התא (r, c) בסריקה הרציפה. השורות יכולות להיות באורכים שונים. מניחים שהתא קיים.`,
io: `flat_index([[5, 1], [7, 7, 7, 2], [], [2, 9, 4]], 3, 1)  →  7`, starter: `def flat_index(mat, r, c):
    pass
`,
tests: [{c: `flat_index([[5, 1], [7, 7, 7, 2], [], [2, 9, 4]], 3, 1)`, out: `7`}, {c: `flat_index([[5, 1], [7, 7, 7, 2], [], [2, 9, 4]], 0, 1)`, out: `1`}, {c: `flat_index([[5, 1], [7, 7, 7, 2], [], [2, 9, 4]], 1, 0)`, out: `2`}, {c: `flat_index([[], [8]], 1, 0)`, out: `0`}],
hints: [`כל השורות <b>שמעל</b> r נספרות במלואן. ומתוך השורה r עצמה?`, `בדיוק c תאים. לולאה אחת על <code>range(r)</code> שמחברת <code>len(mat[i])</code>.`],
solution: `def flat_index(mat, r, c):
    k = c
    for i in range(r):
        k += len(mat[i])
    return k
`},
{id: `4.4.3`, level: 2, fn: true, title: `המופע הראשון`, statement: `<code>find_first(mat, x)</code> מחזירה את השורה והעמודה (<b>שני ערכים</b>) של המופע הראשון של x בסריקה הרציפה. אם x לא קיים, מחזירה <code>-1, -1</code>.`,
io: `find_first([[5, 1], [], [7, 1]], 1)  →  (0, 1)
find_first([[5, 1], [], [7, 1]], 7)  →  (2, 0)
find_first([[5, 1], [], [7, 1]], 8)  →  (-1, -1)`, starter: `def find_first(mat, x):
    pass
`,
tests: [{c: `find_first([[5, 1], [], [7, 1]], 1)`, out: `(0, 1)`}, {c: `find_first([[5, 1], [], [7, 1]], 7)`, out: `(2, 0)`}, {c: `find_first([[5, 1], [], [7, 1]], 8)`, out: `(-1, -1)`}, {c: `find_first([], 3)`, out: `(-1, -1)`}],
hints: [`ברגע שנמצא: <code>return r, c</code>. ה-return יוצא משתי הלולאות בבת אחת, וזה היתרון הגדול שלו על פני <code>break</code>.`, `<code>return -1, -1</code> רק אחרי שתי הלולאות.`],
solution: `def find_first(mat, x):
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if mat[r][c] == x:
                return r, c
    return -1, -1
`},
{id: `4.4.4`, level: 2, fn: true, title: `הרצף השווה הארוך`, statement: `<code>longest_run(mat)</code> מחזירה את אורך הרצף הארוך ביותר של איברים שווים בסריקה הרציפה. רצף <b>יכול לעבור משורה לשורה</b>. אם אין איברים, מחזירה 0. בלי לבנות רשימה נוספת.`,
io: `longest_run([[1, 4], [4, 4, 2], [2]])  →  3     (4, 4, 4)`, starter: `def longest_run(mat):
    pass
`,
tests: [{c: `longest_run([[1, 4], [4, 4, 2], [2]])`, out: `3`}, {c: `longest_run([[3], [], [3], [3, 1]])`, out: `3`}, {c: `longest_run([])`, out: `0`}, {c: `longest_run([[], []])`, out: `0`}, {c: `longest_run([[1, 2], [3, 4]])`, out: `1`}, {c: `longest_run([[1, 1], [2, 2], [2, 2]])`, out: `4`}],
hints: [`זה 3.2.4 (<code>cur</code> ו-<code>best</code>), עם <code>prev</code> במקום <code>lst[i - 1]</code>.`, `שלושת המשתנים מאותחלים לפני שתי הלולאות: <code>prev = None</code>, <code>cur = 0</code>, <code>best = 0</code>. כך גם המקרה הריק יוצא נכון.`],
solution: `def longest_run(mat):
    prev = None
    cur = 0
    best = 0
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if mat[r][c] == prev:
                cur += 1
            else:
                cur = 1
            if cur > best:
                best = cur
            prev = mat[r][c]
    return best
`},
{id: `4.4.5`, level: 2, fn: true, title: `התא הבא`, statement: `<code>next_cell(mat, r, c)</code> מחזירה את השורה והעמודה (<b>שני ערכים</b>) של התא שבא אחרי (r, c) בסריקה הרציפה, תוך דילוג על שורות ריקות. אם (r, c) הוא התא האחרון, מחזירה <code>-1, -1</code>. מניחים ש-(r, c) קיים.`,
io: `m = [[5, 1], [], [], [7, 8]]
next_cell(m, 0, 0)  →  (0, 1)
next_cell(m, 0, 1)  →  (3, 0)
next_cell(m, 3, 1)  →  (-1, -1)`, starter: `def next_cell(mat, r, c):
    pass
`,
tests: [{c: `next_cell([[5, 1], [], [], [7, 8]], 0, 0)`, out: `(0, 1)`}, {c: `next_cell([[5, 1], [], [], [7, 8]], 0, 1)`, out: `(3, 0)`}, {c: `next_cell([[5, 1], [], [], [7, 8]], 3, 1)`, out: `(-1, -1)`}, {c: `next_cell([[5], []], 0, 0)`, out: `(-1, -1)`}, {c: `next_cell([[5], [6]], 0, 0)`, out: `(1, 0)`}],
hints: [`מקרה קל: אם <code>c + 1 &lt; len(mat[r])</code>, נשארים באותה שורה.`, `אחרת: <code>r += 1</code>, וממשיכים לרדת <b>כל עוד</b> r חוקי והשורה ריקה.`, `אחרי ה-while: אם r הגיע ל-<code>len(mat)</code> אין תא הבא. אחרת, התא הוא <code>(r, 0)</code>.`],
solution: `def next_cell(mat, r, c):
    if c + 1 < len(mat[r]):
        return r, c + 1
    r += 1
    while r < len(mat) and len(mat[r]) == 0:
        r += 1
    if r == len(mat):
        return -1, -1
    return r, 0
`},
{id: `4.4.6`, level: 3, exam: true, fn: true, title: `חיפוש תבנית (שני סעיפים)`, statement: `נתונה רשימת רשימות, אולי באורכים שונים ואולי עם שורות ריקות.<br><b>סעיף א':</b> <code>take(mat, r, c, k)</code> מחזירה רשימה חדשה של k האיברים שמתחילים בתא (r, c), לפי הסריקה הרציפה. אם נגמרו האיברים, מחזירה כמה שיש. מניחים שהתא קיים.<br><b>סעיף ב':</b> <code>find_pattern(mat, pattern)</code> מחזירה את השורה והעמודה (שני ערכים) של המקום <b>הראשון</b> שבו הרשימה pattern מופיעה ברצף בסריקה, גם אם היא חוצה שורות. אם לא מופיעה, <code>-1, -1</code>. מניחים ש-pattern לא ריקה. <b>חייב לקרוא לסעיף א'</b>. אסור לשנות את mat.`,
io: `m = [[5, 1], [7, 2], [], [2, 9, 4]]
take(m, 1, 1, 3)             →  [2, 2, 9]
take(m, 3, 1, 5)             →  [9, 4]
find_pattern(m, [2, 2, 9])   →  (1, 1)
find_pattern(m, [9, 5])      →  (-1, -1)`, starter: `def take(mat, r, c, k):
    pass


def find_pattern(mat, pattern):
    pass
`,
tests: [{c: `take([[5, 1], [7, 2], [], [2, 9, 4]], 1, 1, 3)`, out: `[2, 2, 9]`}, {c: `take([[5, 1], [7, 2], [], [2, 9, 4]], 3, 1, 5)`, out: `[9, 4]`}, {c: `take([[5, 1], [7, 2], [], [2, 9, 4]], 0, 0, 1)`, out: `[5]`}, {c: `find_pattern([[5, 1], [7, 2], [], [2, 9, 4]], [2, 2, 9])`, out: `(1, 1)`}, {c: `find_pattern([[5, 1], [7, 2], [], [2, 9, 4]], [9, 5])`, out: `(-1, -1)`}, {c: `find_pattern([[1, 1], [1, 2]], [1, 2])`, out: `(1, 0)`}, {c: `find_pattern([[3, 3], [3]], [3, 3])`, out: `(0, 0)`}, {c: `find_pattern([], [1])`, out: `(-1, -1)`}],
hints: [`סעיף א': שורה r מתחילה מעמודה c, אבל כל השורות שאחריה מתחילות מ-0. פתרון פשוט: לולאה על השורות מ-r, ואחרי כל שורה <code>c = 0</code>.`, `עוצרים כשיש מספיק: <code>if len(result) == k: return result</code> מתוך הלולאה. ואחרי הלולאות <code>return result</code> למקרה שנגמרו האיברים.`, `סעיף ב': סריקה כפולה, ובכל תא <code>if take(mat, r, c, len(pattern)) == pattern</code>. אפשר להשוות שתי רשימות עם <code>==</code>.`],
solution: `def take(mat, r, c, k):
    result = []
    while r < len(mat):
        while c < len(mat[r]):
            if len(result) == k:
                return result
            result.append(mat[r][c])
            c += 1
        r += 1
        c = 0
    return result


def find_pattern(mat, pattern):
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if take(mat, r, c, len(pattern)) == pattern:
                return r, c
    return -1, -1
`}],
quiz: [
{q: `במטריצה עם 6 עמודות בכל שורה, מה המיקום של התא שמספרו הרציף 20?`, code: ``, options: [`(3, 2)`, `(2, 3)`, `(3, 3)`, `(2, 8)`], answer: 0, explain: `<code>20 // 6 = 3</code> ו-<code>20 % 6 = 2</code>. לפני שורה 3 יש 18 תאים, ועוד 2.`},
{q: `מה יודפס?`, code: `mat = [[1, 2], [3], [4, 5, 6]]
count = 0
for r in range(len(mat)):
    for c in range(len(mat[r])):
        if c == len(mat[r]) - 1:
            count += mat[r][c]
print(count)`, options: [`11`, `8`, `21`, `IndexError`], answer: 0, explain: `התנאי תופס את האיבר האחרון בכל שורה: 2 + 3 + 6 = 11.`},
{q: `מה יקרה?`, code: `mat = [[1, 2, 3], [4], [5, 6, 7]]
s = 0
for r in range(len(mat)):
    for c in range(len(mat[0])):
        s += mat[r][c]
print(s)`, options: [`28`, `22`, `IndexError`, `18`], answer: 2, explain: `לפי השורה הראשונה c מגיע עד 2, אבל בשורה 1 יש רק תא אחד. צריך <code>len(mat[r])</code>.`},
{q: `מה יודפס?`, code: `mat = [[1, 2], [2, 3], [3, 3]]
count = 0
for r in range(len(mat)):
    prev = None
    for c in range(len(mat[r])):
        if mat[r][c] == prev:
            count += 1
        prev = mat[r][c]
print(count)`, options: [`1`, `2`, `3`, `0`], answer: 0, explain: `prev מתאפס בכל שורה, ולכן נספר רק הזוג 3, 3 שבתוך שורה 2. אם prev היה מאותחל לפני שתי הלולאות, התשובה הייתה 3.`},
{q: `מה יודפס?`, code: `def f(mat):
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if mat[r][c] > 4:
                return r, c
    return -1, -1

print(f([[1, 4], [], [3, 9, 8]]))`, options: [`(2, 1)`, `(1, 1)`, `(2, 2)`, `(0, 1)`], answer: 0, explain: `4 לא גדול מ-4. השורה הריקה נספרת כשורה 1, ולכן 9 נמצא בשורה 2, עמודה 1. ה-return עוצר לפני 8.`}]},

{id: `4.5`, week: 4, title: `מטריצה חדשה מול שינוי במקום`,
one: `כמו ברשימות (3.4), צריך לדעת אם בונים מטריצה חדשה או משנים את הקיימת. במטריצה יש מלכודת נוספת: היא רשימה של <b>חצים</b> לשורות, ולכן העתק רגיל מעתיק את החצים ומשאיר את אותן שורות.`,
definition: `
<pre class='code'>a = [[1, 2], [3, 4]]
b = a[:]              # new outer list, SAME rows
b[0][0] = 9           # a[0][0] is 9 too!

c = []                # a real copy: copy every row
for row in a:
    c.append(row[:])

mat[i], mat[j] = mat[j], mat[i]      # swap two rows, in place

# transpose in place (square only): each pair is swapped ONCE
for r in range(n):
    for c in range(r + 1, n):
        mat[r][c], mat[c][r] = mat[c][r], mat[r][c]</pre>
<ul>
<li><b>שורות מחליפים בבת אחת, עמודות תא-תא.</b> שורה היא רשימה אחת, ואפשר להחליף את החצים. עמודה מפוזרת, ולכן צריך לולאה על r.</li>
<li><b>החלפה במקום עוברת על חצי מהתאים.</b> אם עוברים על כולם, כל זוג מוחלף פעמיים וחוזר למקום.</li>
<li><b>"במקום"</b> פירושו לשנות את mat עצמה: <code>mat[r][c] = ...</code>. השורה <code>mat = new</code> בתוך פונקציה משנה רק את החץ המקומי, ומי שקרא לה לא רואה כלום.</li>
<li><b>לא לסרוק ולשנות באותו מעבר</b> אם השינוי משפיע על מה שעוד לא בדקת. קודם אוספים מה צריך לשנות, ואז משנים במעבר שני.</li>
<li><b>פונקציה שמשנה במקום</b> בדרך כלל לא מחזירה כלום, כלומר מחזירה None.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 248' class='viz' role='img' aria-label='שחלוף במקום: כל תא מעל האלכסון מוחלף עם התא הסימטרי מתחתיו'><g direction='ltr'><defs><marker id='arw45' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='var(--emd)'/></marker></defs><rect x='70' y='34' width='54' height='54' rx='6' class='b2'/><text x='97' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>1</text><rect x='128' y='34' width='54' height='54' rx='6' class='b1'/><text x='155' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>2</text><rect x='186' y='34' width='54' height='54' rx='6' class='b1'/><text x='213' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>3</text><rect x='70' y='92' width='54' height='54' rx='6' class='b3'/><text x='97' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>4</text><rect x='128' y='92' width='54' height='54' rx='6' class='b2'/><text x='155' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>5</text><rect x='186' y='92' width='54' height='54' rx='6' class='b1'/><text x='213' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>6</text><rect x='70' y='150' width='54' height='54' rx='6' class='b3'/><text x='97' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='128' y='150' width='54' height='54' rx='6' class='b3'/><text x='155' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>8</text><rect x='186' y='150' width='54' height='54' rx='6' class='b2'/><text x='213' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>9</text><rect x='400' y='34' width='54' height='54' rx='6' class='b2'/><text x='427' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>1</text><rect x='458' y='34' width='54' height='54' rx='6' class='b3'/><text x='485' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>4</text><rect x='516' y='34' width='54' height='54' rx='6' class='b3'/><text x='543' y='67.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>7</text><rect x='400' y='92' width='54' height='54' rx='6' class='b1'/><text x='427' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>2</text><rect x='458' y='92' width='54' height='54' rx='6' class='b2'/><text x='485' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>5</text><rect x='516' y='92' width='54' height='54' rx='6' class='b3'/><text x='543' y='125.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>8</text><rect x='400' y='150' width='54' height='54' rx='6' class='b1'/><text x='427' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>3</text><rect x='458' y='150' width='54' height='54' rx='6' class='b1'/><text x='485' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>6</text><rect x='516' y='150' width='54' height='54' rx='6' class='b2'/><text x='543' y='183.3' font-size='18' text-anchor='middle' class='mono' style='font-size:18px'>9</text><path d='M262,120 H380' fill='none' stroke='var(--emd)' stroke-width='2' marker-end='url(#arw45)'/><text x='321' y='108' text-anchor='middle' class='mono' style='font-size:13px'>swap</text><text x='155' y='24' text-anchor='middle' class='mono' style='font-size:13px'>before</text><text x='485' y='24' text-anchor='middle' class='mono' style='font-size:13px'>after</text><text x='320' y='236' text-anchor='middle' class='mono' style='font-size:13px'>only c &gt; r:   (0,1)↔(1,0)   (0,2)↔(2,0)   (1,2)↔(2,1)</text></g></svg>
<p>שחלוף במקום: כל תא ירוק מעל האלכסון מתחלף עם התא הוורוד שמולו. האלכסון לא זז. עוברים רק על <code>c &gt; r</code>, שלושה זוגות במטריצה 3 על 3, וזהו.</p>`,
steps: [
`<b>קרא את הדרישה:</b> "מחזירה מטריצה חדשה" או "משנה את המטריצה". "בלי מבני עזר" פירושו החלפות ומשתנה זמני בלבד.`,
`<b>חדשה:</b> בונים שורה אחרי שורה. אם רק חלק מהתאים משתנים, מעתיקים (<code>row[:]</code> לכל שורה) ומשנים את ההעתק.`,
`<b>במקום:</b> כתוב לאן כל תא עובר: <code>(r, c) → (?, ?)</code>. אם זה זוגות, החלפה על חצי מהתאים. אם זו שרשרת, שומרים אחד בצד ומזיזים מהסוף.`,
`<b>פרק לפעולות מוכרות:</b> שחלוף, היפוך שורה, החלפת שורות. כל אחת היא פונקציה קצרה שנבדקת לבד.`,
`<b>בדוק</b> מה הפונקציה מחזירה <b>וגם</b> איך המקור נראה אחריה, על גודל זוגי ואי-זוגי.`],
example: `
<p class='ex-q'>פונקציה שמחליפה בין שתי עמודות במטריצה, במקום.</p>
<pre class='code'>def swap_cols(mat, i, j):
    for r in range(len(mat)):
        mat[r][i], mat[r][j] = mat[r][j], mat[r][i]

m = [[1, 2, 3], [4, 5, 6]]
swap_cols(m, 0, 2)
print(m)            # [[3, 2, 1], [6, 5, 4]]</pre>
<p>בכל שורה מחליפים שני תאים. אין <code>return</code>, כי השינוי כבר קרה ב-m. להחלפה של שתי <b>שורות</b> אין צורך בלולאה בכלל: זה תרגיל 4.5.1.</p>`,
mistake: `
<p><b>העתק שטוח:</b> <code>b = a[:]</code> או <code>list(a)</code> נראה כמו העתק, אבל השורות משותפות. זו אותה מלכודת של <code>[[0] * 3] * 2</code>, והיא מפילה פתרונות בשאלות של "אסור לשנות את המקור".</p>
<p><b>שחלוף על כל התאים:</b></p>
<pre class='code'>for r in range(n):
    for c in range(n):          # every pair is swapped twice
        mat[r][c], mat[c][r] = mat[c][r], mat[r][c]
# the matrix looks exactly as before</pre>
<p><b>לבנות חדשה כשביקשו במקום:</b> <code>mat = result</code> בסוף הפונקציה לא משנה את המטריצה של מי שקרא. (אפשר להעתיק חזרה תא-תא, אבל אם אסור מבנה עזר, זה לא נחשב.)</p>`,
patterns: `
<ul>
<li><b>2024 Y שאלה 2 (30 נק'):</b> סיבוב מטריצה ריבועית ב-90 מעלות <b>במקום</b>, בלי רשימות עזר. אבני הבניין הן תרגילים 4.5.3 ו-4.5.4. אחרי ששניהם עוברים, נסה על דף: מה יוצא אם עושים אותם אחד אחרי השני?</li>
<li><b>"אסור לשנות את הרשימות"</b> (2025 X): ההעתק האמיתי מכאן הוא מה שמגן עליך.</li>
<li><b>מה יודפס</b> אחרי <code>b = a[:]</code> ושינוי של <code>b[0][0]</code>, או אחרי <code>[[0] * 3] * 2</code>: אותה מלכודת בשתי תחפושות.</li>
</ul>`,
exercises: [
{id: `4.5.1`, level: 1, fn: true, title: `החלפת שורות`, statement: `<code>swap_rows(mat, i, j)</code> מחליפה בין שורה i לשורה j <b>במקום</b>, ולא מחזירה כלום. זו פעולת השורה הראשונה מהדירוג באלגברה לינארית. בלי לולאה. (הבדיקה מראה זוג: מה שהוחזר, והמטריצה אחרי הקריאה.)`,
io: `m = [[1, 2], [3, 4], [5, 6]]
swap_rows(m, 0, 2)   →  None      and m is now [[5, 6], [3, 4], [1, 2]]`, starter: `def swap_rows(mat, i, j):
    pass
`,
tests: [{pre: `m = [[1, 2], [3, 4], [5, 6]]`, c: `(swap_rows(m, 0, 2), m)`, out: `(None, [[5, 6], [3, 4], [1, 2]])`}, {pre: `m = [[1], [2]]`, c: `(swap_rows(m, 1, 0), m)`, out: `(None, [[2], [1]])`}, {pre: `m = [[7, 8]]`, c: `(swap_rows(m, 0, 0), m)`, out: `(None, [[7, 8]])`}],
hints: [`<code>mat[i]</code> הוא איבר ברשימה החיצונית, בדיוק כמו <code>lst[i]</code>. איך מחליפים שני איברים ברשימה?`],
solution: `def swap_rows(mat, i, j):
    mat[i], mat[j] = mat[j], mat[i]
`},
{id: `4.5.2`, level: 1, fn: true, title: `העתק אמיתי`, statement: `<code>copy_matrix(mat)</code> מחזירה העתק מלא של המטריצה: שינוי של תא בהעתק לא משנה את המקור. השורות יכולות להיות באורכים שונים.`,
io: `a = [[1, 2], [3, 4]]
b = copy_matrix(a)
b[0][0] = 9        →  a is still [[1, 2], [3, 4]]`, starter: `def copy_matrix(mat):
    pass
`,
tests: [{pre: `a = [[1, 2], [3, 4]]
b = copy_matrix(a)
b[0][0] = 9`, c: `(a, b)`, out: `([[1, 2], [3, 4]], [[9, 2], [3, 4]])`}, {c: `copy_matrix([[1], [], [2, 3]])`, out: `[[1], [], [2, 3]]`}, {pre: `a = [[5]]
b = copy_matrix(a)
b.append([6])`, c: `(a, b)`, out: `([[5]], [[5], [6]])`}, {c: `copy_matrix([])`, out: `[]`}],
hints: [`<code>mat[:]</code> נכשל בבדיקה הראשונה, כי השורות נשארות משותפות.`, `לולאה על השורות, ולכל אחת <code>result.append(row[:])</code>.`],
solution: `def copy_matrix(mat):
    result = []
    for row in mat:
        result.append(row[:])
    return result
`},
{id: `4.5.3`, level: 2, fn: true, title: `שחלוף במקום`, statement: `<code>transpose_in_place(mat)</code> מקבלת מטריצה <b>ריבועית</b> והופכת שורות לעמודות <b>במקום</b>, בלי רשימה או מטריצה נוספת. לא מחזירה כלום.`,
io: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
transpose_in_place(m)   →  m is now [[1, 4, 7], [2, 5, 8], [3, 6, 9]]`, starter: `def transpose_in_place(mat):
    pass
`,
tests: [{pre: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`, c: `(transpose_in_place(m), m)`, out: `(None, [[1, 4, 7], [2, 5, 8], [3, 6, 9]])`}, {pre: `m = [[1, 2], [3, 4]]`, c: `(transpose_in_place(m), m)`, out: `(None, [[1, 3], [2, 4]])`}, {pre: `m = [[5]]`, c: `(transpose_in_place(m), m)`, out: `(None, [[5]])`}, {pre: `m = []`, c: `(transpose_in_place(m), m)`, out: `(None, [])`}],
hints: [`המטריצה לא השתנתה בכלל? החלפת כל זוג פעמיים.`, `עוברים רק על התאים שמעל האלכסון: <code>for c in range(r + 1, n)</code>.`],
solution: `def transpose_in_place(mat):
    n = len(mat)
    for r in range(n):
        for c in range(r + 1, n):
            mat[r][c], mat[c][r] = mat[c][r], mat[r][c]
`},
{id: `4.5.4`, level: 2, fn: true, title: `מראה במקום`, statement: `<code>mirror(mat)</code> הופכת את סדר האיברים <b>בכל שורה</b>, במקום, כאילו מסתכלים על המטריצה במראה. השורות יכולות להיות באורכים שונים. בלי <code>reverse</code>, בלי slicing ובלי רשימה נוספת. לא מחזירה כלום.`,
io: `m = [[1, 2, 3], [4, 5, 6]]
mirror(m)   →  m is now [[3, 2, 1], [6, 5, 4]]`, starter: `def mirror(mat):
    pass
`,
tests: [{pre: `m = [[1, 2, 3], [4, 5, 6]]`, c: `(mirror(m), m)`, out: `(None, [[3, 2, 1], [6, 5, 4]])`}, {pre: `m = [[1, 2, 3, 4], [5], []]`, c: `(mirror(m), m)`, out: `(None, [[4, 3, 2, 1], [5], []])`}, {pre: `m = []`, c: `(mirror(m), m)`, out: `(None, [])`}],
hints: [`זה 3.4.2 (היפוך במקום) לכל שורה. אפשר לכתוב אותו כפונקציית עזר ולקרוא לה: <code>for row in mat: reverse_in_place(row)</code>.`, `למה זה עובד עם <code>for row in mat</code>? כי row הוא חץ לשורה עצמה, ומשנים את <b>התאים</b> שלה, לא את row.`],
solution: `def reverse_in_place(lst):
    n = len(lst)
    for i in range(n // 2):
        lst[i], lst[n - 1 - i] = lst[n - 1 - i], lst[i]

def mirror(mat):
    for row in mat:
        reverse_in_place(row)
`},
{id: `4.5.5`, level: 3, fn: true, title: `אפסים מתפשטים`, statement: `<code>spread_zeros(mat)</code>: לכל תא שהיה 0 <b>במקור</b>, מאפסת את כל השורה ואת כל העמודה שלו. השינוי במקום, ולא מחזירים כלום. מותר להשתמש ברשימות עזר. כל השורות באותו אורך.`,
io: `m = [[1, 2, 3],
     [4, 0, 6],
     [7, 8, 9]]
spread_zeros(m)   →  m is now [[1, 0, 3], [0, 0, 0], [7, 0, 9]]`, starter: `def spread_zeros(mat):
    pass
`,
tests: [{pre: `m = [[1, 2, 3], [4, 0, 6], [7, 8, 9]]`, c: `(spread_zeros(m), m)`, out: `(None, [[1, 0, 3], [0, 0, 0], [7, 0, 9]])`}, {pre: `m = [[1, 2], [3, 4]]`, c: `(spread_zeros(m), m)`, out: `(None, [[1, 2], [3, 4]])`}, {pre: `m = [[0, 1, 2], [3, 4, 5], [6, 7, 0]]`, c: `(spread_zeros(m), m)`, out: `(None, [[0, 0, 0], [0, 4, 0], [0, 0, 0]])`}, {pre: `m = []`, c: `(spread_zeros(m), m)`, out: `(None, [])`}],
hints: [`אם מאפסים תוך כדי הסריקה, האפסים החדשים נראים כמו אפסים מהמקור, ובסוף הכול 0.`, `מעבר ראשון, רק קריאה: אוספים לשתי רשימות את מספרי השורות ומספרי העמודות שיש בהן 0.`, `מעבר שני: תא מתאפס אם <code>r in zero_rows or c in zero_cols</code>.`],
solution: `def spread_zeros(mat):
    zero_rows = []
    zero_cols = []
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if mat[r][c] == 0:
                zero_rows.append(r)
                zero_cols.append(c)
    for r in range(len(mat)):
        for c in range(len(mat[r])):
            if r in zero_rows or c in zero_cols:
                mat[r][c] = 0
`},
{id: `4.5.6`, level: 3, exam: true, fn: true, title: `המסגרת זזה (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>frame_cells(n)</code> מחזירה רשימה של המיקומים <code>[r, c]</code> על המסגרת של מטריצה ריבועית בגודל n, <b>עם כיוון השעון</b>, החל מ-<code>[0, 0]</code>. כל מיקום פעם אחת. ל-n = 0 מחזירה <code>[]</code>.<br><b>סעיף ב':</b> <code>rotate_frame(mat)</code> מקבלת מטריצה ריבועית ומזיזה כל ערך שעל המסגרת מקום אחד <b>עם כיוון השעון</b>, במקום. התאים הפנימיים לא משתנים. לא מחזירה כלום. <b>חייב לקרוא לסעיף א'</b>, ואסור לבנות מטריצה נוספת.`,
io: `frame_cells(2)   →  [[0, 0], [0, 1], [1, 1], [1, 0]]
m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
rotate_frame(m)  →  m is now [[4, 1, 2], [7, 5, 3], [8, 9, 6]]`, starter: `def frame_cells(n):
    pass


def rotate_frame(mat):
    pass
`,
tests: [{c: `frame_cells(2)`, out: `[[0, 0], [0, 1], [1, 1], [1, 0]]`}, {c: `frame_cells(3)`, out: `[[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0]]`}, {c: `(frame_cells(0), frame_cells(1))`, out: `([], [[0, 0]])`}, {pre: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`, c: `(rotate_frame(m), m)`, out: `(None, [[4, 1, 2], [7, 5, 3], [8, 9, 6]])`}, {pre: `m = [[1, 2], [3, 4]]`, c: `(rotate_frame(m), m)`, out: `(None, [[3, 1], [4, 2]])`}, {pre: `m = [[1, 2, 3, 4], [5, 0, 0, 6], [7, 0, 0, 8], [9, 10, 11, 12]]`, c: `(rotate_frame(m), m)`, out: `(None, [[5, 1, 2, 3], [7, 0, 0, 4], [9, 0, 0, 6], [10, 11, 12, 8]])`}, {pre: `m = [[5]]`, c: `(rotate_frame(m), m)`, out: `(None, [[5]])`}, {pre: `m = []`, c: `(rotate_frame(m), m)`, out: `(None, [])`}],
hints: [`סעיף א': ארבע צלעות, וכל צלע לוקחת <code>n - 1</code> תאים: מתחילה בפינה שלה ועוצרת <b>לפני</b> הפינה הבאה. כך אין כפילויות. n = 1 מטופל לחוד.`, `הצלעות: <code>[0, i]</code>, ואז <code>[i, n - 1]</code>, ואז <code>[n - 1, n - 1 - i]</code>, ואז <code>[n - 1 - i, 0]</code>, כולן עם <code>for i in range(n - 1)</code>.`, `סעיף ב': רשימת המיקומים הופכת את המסגרת לרשימה רגילה, וזה בדיוק "סיבוב ימינה במקום" (3.4.3): שומרים את האחרון, מזיזים <b>מהסוף להתחלה</b>, ושמים אותו בראש.`],
solution: `def frame_cells(n):
    if n == 1:
        return [[0, 0]]
    cells = []
    for i in range(n - 1):
        cells.append([0, i])
    for i in range(n - 1):
        cells.append([i, n - 1])
    for i in range(n - 1):
        cells.append([n - 1, n - 1 - i])
    for i in range(n - 1):
        cells.append([n - 1 - i, 0])
    return cells


def rotate_frame(mat):
    cells = frame_cells(len(mat))
    if len(cells) == 0:
        return
    end = cells[-1]
    last = mat[end[0]][end[1]]
    for k in range(len(cells) - 1, 0, -1):
        to = cells[k]
        source = cells[k - 1]
        mat[to[0]][to[1]] = mat[source[0]][source[1]]
    mat[0][0] = last
`}],
quiz: [
{q: `מה יודפס?`, code: `a = [[1, 2], [3, 4]]
b = a[:]
b[0][0] = 9
b.append([5, 6])
print(a)`, options: [`[[1, 2], [3, 4]]`, `[[9, 2], [3, 4]]`, `[[9, 2], [3, 4], [5, 6]]`, `[[1, 2], [3, 4], [5, 6]]`], answer: 1, explain: `הרשימה החיצונית הועתקה, ולכן append לא נראה ב-a. אבל השורות משותפות, ולכן ה-9 כן נראה.`},
{q: `מה יודפס?`, code: `mat = [[1, 2], [3, 4]]
for r in range(2):
    for c in range(2):
        mat[r][c], mat[c][r] = mat[c][r], mat[r][c]
print(mat)`, options: [`[[1, 3], [2, 4]]`, `[[1, 2], [3, 4]]`, `[[4, 3], [2, 1]]`, `[[1, 1], [4, 4]]`], answer: 1, explain: `הזוג (0,1) ו-(1,0) מוחלף פעמיים וחוזר למקום. צריך <code>range(r + 1, n)</code>.`},
{q: `מה יודפס?`, code: `def f(mat):
    new = []
    for row in mat:
        new.append([0, 0])
    mat = new

m = [[1, 2], [3, 4]]
f(m)
print(m)`, options: [`[[0, 0], [0, 0]]`, `[[1, 2], [3, 4]]`, `None`, `[]`], answer: 1, explain: `<code>mat = new</code> מחליף רק את החץ המקומי של הפונקציה. m לא השתנתה. לשינוי במקום משנים תאים: <code>mat[r][c] = 0</code>.`},
{q: `מה יודפס?`, code: `m = [[1, 2], [3, 4]]
for row in m:
    row[0] = 0
print(m)`, options: [`[[1, 2], [3, 4]]`, `[[0, 2], [0, 4]]`, `[[0, 0], [3, 4]]`, `[0, 0]`], answer: 1, explain: `row הוא חץ לשורה האמיתית, ו-<code>row[0] = 0</code> משנה תא בתוכה. זה שונה מ-<code>x = 0</code> על מספר, שלא משנה כלום (3.1).`},
{q: `מה יודפס?`, code: `m = [[1, 2], [3, 4]]
m[0] = m[1]
m[0][0] = 7
print(m)`, options: [`[[7, 4], [3, 4]]`, `[[7, 4], [7, 4]]`, `[[7, 2], [3, 4]]`, `[[3, 4], [7, 4]]`], answer: 1, explain: `<code>m[0] = m[1]</code> לא מעתיק את השורה, אלא מפנה את שני המקומות לאותה שורה. לכן השינוי נראה בשתיהן.`}]}
);
DATA.glossary.push(
[`מטריצה`, `matrix list of lists 2d`, `רשימה של שורות, וכל שורה היא רשימה. <code>mat[r][c]</code>: קודם שורה, אחר כך עמודה.`, `4.1`],
[`מידות מטריצה`, `rows cols len(mat[0])`, `<code>len(mat)</code> שורות, <code>len(mat[0])</code> עמודות. על מטריצה ריקה <code>mat[0]</code> קורס.`, `4.1`],
[`עמודה`, `column`, `אין לה משתנה משלה: c קבוע ו-r רץ, <code>mat[r][c]</code>.`, `4.1`],
[`בניית מטריצה`, `new matrix [[0] * c] * r trap`, `<code>row = []</code> חדשה בכל סיבוב. <code>[[0] * c] * r</code> משכפל את אותה שורה.`, `4.1`],
[`שחלוף`, `transpose`, `שורות הופכות לעמודות. חדשה: 4.1.4. במקום, רק לריבועית: מחליפים כש-<code>c &gt; r</code>.`, `4.5`],
[`אלכסון ראשי ומשני`, `diagonal`, `ראשי <code>mat[i][i]</code>, משני <code>mat[i][n - 1 - i]</code>. לולאה אחת.`, `4.2`],
[`מסגרת`, `frame border`, `<code>r == 0 or r == rows - 1 or c == 0 or c == cols - 1</code>.`, `4.2`],
[`נחש`, `snake zigzag`, `שורה זוגית משמאל לימין, אי-זוגית עם <code>range(cols - 1, -1, -1)</code>.`, `4.2`],
[`משולש עליון / תחתון`, `triangle upper lower`, `מתחת לאלכסון: <code>range(r)</code>. מעליו: <code>range(r + 1, n)</code>.`, `4.2`],
[`8 שכנים`, `neighbors dr dc directions`, `<code>dr</code> ו-<code>dc</code> מ-<code>-1</code> עד 1, בלי (0, 0), ובדיקת גבולות לפני כל גישה.`, `4.3`],
[`בדיקת גבולות`, `in_bounds bounds`, `<code>0 &lt;= r &lt; len(mat) and 0 &lt;= c &lt; len(mat[r])</code>. אינדקס שלילי לא נותן שגיאה.`, `4.3`],
[`continue`, `continue`, `מדלג על שאר הגוף ועובר לסיבוב הבא של אותה לולאה.`, `4.3`],
[`סריקה רציפה`, `flat scan running index`, `שורה אחרי שורה כאילו זו רשימה אחת. משתנים של הסריקה מאותחלים לפני שתי הלולאות.`, `4.4`],
[`מספר רציף`, `flat index // %`, `בשורות שוות: <code>k = r * cols + c</code>, <code>r = k // cols</code>, <code>c = k % cols</code>.`, `4.4`],
[`שורות באורכים שונים`, `jagged rows`, `תמיד <code>len(mat[r])</code>, לא <code>len(mat[0])</code>. שורה ריקה היא מקרה חוקי.`, `4.4`],
[`העתק של מטריצה`, `deep copy row[:]`, `מעתיקים כל שורה: <code>new.append(row[:])</code>. <code>mat[:]</code> משאיר שורות משותפות.`, `4.5`]
);
DATA.cheat.push({week: 4, title: `פרק 4 · מטריצות`, html: `
<div class='cs-block'><h4>גישה ובנייה</h4>
<pre>mat[r][c]  len(mat)=rows  len(mat[r])=cols
per row: r outside | per col: c outside
new = []
for r in ...: row = []; ...; new.append(row)
[[0]*c]*r → same row! never
copy: for row in mat: new.append(row[:])</pre></div>
<div class='cs-block'><h4>צורות (n = len(mat))</h4>
<pre>main mat[i][i]   second mat[i][n-1-i]
below: range(r)  above: range(r+1, n)
frame: r==0 or r==rows-1
       or c==0 or c==cols-1
snake: r%2==1 → range(cols-1, -1, -1)
ring k: k .. n-1-k,  (n+1)//2 rings</pre></div>
<div class='cs-block'><h4>שכבות ומסגרות (levels)</h4>
<pre>level (from 1), any rows x cols:
 min(r, c, R-1-r, C-1-c) + 1
ring k (from 0) = level k+1:
 top=k   bottom=R-1-k
 left=k  right=C-1-k
 r in range(top, bottom+1)
 c in range(left, right+1)
 on ring: r==top or r==bottom
       or c==left or c==right
rings: (min(R, C)+1)//2
corner (square): min(r, c)+1</pre></div>
<div class='cs-block'><h4>שכנים</h4>
<pre>def in_bounds(mat, r, c):
  return 0&lt;=r&lt;len(mat) and 0&lt;=c&lt;len(mat[r])
for dr in range(-1, 2):
  for dc in range(-1, 2):
    if dr == 0 and dc == 0: continue
    if in_bounds(mat, r+dr, c+dc): ...
mat[-1] = last row, no error!</pre></div>
<div class='cs-block'><h4>סריקה רציפה</h4>
<pre>k = r*cols + c   r = k//cols  c = k%cols
jagged: always len(mat[r])
k = c + sum of len(mat[i]) for i &lt; r
prev/cur/best: init BEFORE both loops
return r, c  leaves both loops</pre></div>
<div class='cs-block'><h4>במקום</h4>
<pre>rows: mat[i], mat[j] = mat[j], mat[i]
transpose: c in range(r+1, n), swap
mat = new inside f → caller unchanged
collect first, change in a 2nd pass</pre></div>`});
