const rawData = `Timestamp,NAME:,Which of the following age groups do you belong to?,What is your highest level of education?,"If you are purchasing medication today, was it primarily based on a doctor's prescription or your own decision (self-diagnosis)?",Do you feel self-diagnosis is safe for minor illnesses?,"On a scale of 1 to 5, how confident are you in self-diagnosing your illness?",How many times per month do you buy medicines WITHOUT a prescription?
03/13/2026,PRANAV,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/14/2026,Nandhu.T,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,4 — Fairly confident,1 time
03/15/2026,Praveen ,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,4 — Fairly confident,1 time
03/15/2026,Ambujam Pillai,50 - 64,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/15/2026,Kokilabani rajan,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
03/15/2026,Shyamala devi,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/16/2026,Channakeshava R,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
03/17/2026,Natarajan Chetty,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/17/2026,Padmavathi ,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
03/17/2026,Thankamani,25 - 34,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/18/2026,Anbarasan,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,1 time
03/18/2026,Satyanarayana M,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/18/2026,Nagadheepen ,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Manjunath ,25 - 34,school level (12th),Based on a prescription from a registered doctor,YES - ITS SAFE,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Krishnan,18 - 24,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Selvarani Nathan,25 - 34,school level (12th),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,1 time
03/19/2026,Swamy,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/19/2026,Manikandan perumal ,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/20/2026,Annapurna,25 - 34,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Nithin ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Palani,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,1 time
03/20/2026,Arumugam selvam ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/20/2026,perumal,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,1 — Not confident at all,1 time
03/20/2026,Arumugam selvam,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Vamsi,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/21/2026,Nagaraju kumbar ,25 - 34,school level (12th),Based on a prescription from a registered doctor,YES - ITS SAFE,1 — Not confident at all,0 — I always use a prescription
03/21/2026,Veerabhadra ,65 and above,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/22/2026,Rameshan kumbar,18 - 24,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/22/2026,Annamalai ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/23/2026,Shanmugam rajan,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
03/22/2026,Shivakumar ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,1 time
03/23/2026,Venkatalakshmi N,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),NO,1 — Not confident at all,1 time
03/23/2026,Jaya,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,1 — Not confident at all,2 – 3 times
03/23/2026,Anjana,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/23/2026,Vijayalakshmi R ,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/24/2026,Ranga,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,2 – 3 times
03/24/2026,Saveetha,50 - 64,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,2 — Slightly confident,2 – 3 times
03/24/2026,Venkatesh Gowda ,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,2 – 3 times
03/25/2026,Moorthy,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,2 – 3 times
03/25/2026,Swaroopa rani,50 - 64,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
03/25/2026,Karthik ,35 - 49,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/26/2026,sabari,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
03/26/2026,Gopal,65 and above,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
03/26/2026,Srinivas,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/26/2026,Narasimha rao,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,2 – 3 times
03/26/2026,Kamakshi,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,4 — Fairly confident,0 — I always use a prescription
03/27/2026,Basavaraju patil,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/27/2026,Kamesh,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/28/2026,Rekha kumari,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,2 — Slightly confident,2 – 3 times
03/28/2026,Vimal,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,MORE THAN 3
03/28/2026,Tamilselvi,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/28/2026,thirumalai,35 - 49,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/29/2026,Venkatesan gopal ,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
03/29/2026,Rakesh ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/29/2026,Lakshmidevamma K,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/29/2026,abdul kadhar,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/30/2026,Radhamani pillai,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
03/30/2026,Suryanarayana M,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/30/2026,Syed ali,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/31/2026,Pradeep ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,3 — Neutral,0 — I always use a prescription
03/31/2026,Sivakami pillai,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),NO,1 — Not confident at all,2 – 3 times
03/31/2026,Anish ,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
04/01/2026,Ratnamala Rao,65 and above,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
04/02/2026,Rohit ,50 - 64,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
04/03/2026,Krishna kutty M,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,1 time
04/04/2026,Neeraj,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
04/05/2026,Girija devi,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),NO,3 — Neutral,2 – 3 times
04/06/2026, Siraj Ahmed,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,YES - ITS SAFE,2 — Slightly confident,0 — I always use a prescription
04/07/2026,Rajeshwari gopal,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
04/08/2026,Madhan,18 - 24,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,MORE THAN 3
04/09/2026,Venkataramaiah P,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
04/10/2026,Kumari ,18 - 24,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
04/11/2026,Lissy Mathew ,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
04/12/2026,Ramalingam ,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,MORE THAN 3
04/13/2026,Veerraju naidu,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
04/14/2026,Sara,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
04/15/2026,Bala nair ,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
04/16/2026,Suvarnarekha P,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,MORE THAN 3
04/17/2026,Bhavani Devi,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
04/18/2026,Susheela bai,35 - 49,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
04/19/2026,Siddegowsa nayak,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
04/20/2026,Balasubramanian S,25 - 34,no education,Based on my own assessment (self-diagnosis),NO,5 — Very confident,MORE THAN 3`;

const rows = rawData.split('\n').slice(1); // skip header
let selfDiag = 0;
let prescription = 0;
const targetColumnIndex = 4; // 0-based

rows.forEach(row => {
    // Basic CSV split is enough for this simple data
    const cols = row.split(',');
    // Wait, some columns might be quoted if they contain commas.
    // The target column is: "If you are purchasing medication today..."
    // In our data, it's the 4th column (0, 1, 2, 3, 4)
    // Row example: 03/13/2026,PRANAV,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
    // Col 0: Timestamp
    // Col 1: NAME:
    // Col 2: Age
    // Col 3: Edu
    // Col 4: Choice <-- This is the one.
    
    // Actually, looking at the header, col 4 is indeed "If you are purchasing..."
    // Let's re-parse more carefully.
    
    const choice = cols[4];
    if (choice.includes('self-diagnosis')) selfDiag++;
    else if (choice.includes('prescription')) prescription++;
});

console.log('Self-Diagnosis:', selfDiag);
console.log('Prescription:', prescription);
console.log('Total:', selfDiag + prescription);
console.log('% Self-Diagnosis:', (selfDiag / (selfDiag + prescription) * 100).toFixed(2));
