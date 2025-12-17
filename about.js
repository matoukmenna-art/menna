// بيانات الفريق
const teamMembers = [
    { name: "منة ياسر ", img: "images/IMG-20250620-WA0020.jpg" },
    { name: "خلود وجية", img: "images/kkkk.jpg" },
    { name: "أية درويش", img: "images/sssssssss.jpg" },
    { name: "نورهان أحمد", img: "images/nnnnn.jpg" },
    { name: "رنا صفوت", img: "images/iiiiii.jpg" },
    { name: "نرمين مسعد", img: "images/nnmmm.jpg" }
];

const teamContainer = document.getElementById('team-cards');

teamMembers.forEach(member => {
    const card = document.createElement('div');
    card.classList.add('team-card');
    card.setAttribute('data-aos', 'fade-up');

    card.innerHTML = `
        <img src="${member.img}" alt="${member.name}">
        <span>${member.name}</span>
    `;

    teamContainer.appendChild(card);
});
