
// Update Waktu Real-time
function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').innerText = "Dikirim pada: " + now.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' });
}
updateTime()
// Handle Logic Form
const form = document.getElementById('messageForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Ambil Value
    const nama = document.getElementById('inputNama').value;
    const tgl = document.getElementById('inputTgl').value;
    const jk = document.querySelector('input[name="jk"]:checked').value;
    const pesan = document.getElementById('inputPesan').value
    const visitor = document.getElementById('visitorName');
    visitor.innerText = nama;
    // Efek loading sederhana
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = "Mengirim...";
    btn.disabled = true
    setTimeout(() => {
        // Tampilkan ke Result Card
        document.getElementById('resNama').innerText = nama;
        document.getElementById('resTgl').innerText = tgl;
        document.getElementById('resJK').innerText = jk;
        document.getElementById('resPesan').innerText = `"${pesan}"`
        updateTime();
        
        // Reset Button & Form
        btn.innerText = originalText;
        btn.disabled = false;
        form.reset();
        
        // Animasi scroll ke result di mobile
        if(window.innerWidth < 1024) {
            document.getElementById('resNama').scrollIntoView({ behavior: 'smooth' });
        }
    }, 600);
});