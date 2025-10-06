"use client"

const Home = () => {
    return (
        <section className=''>    
                  <div className="min-h-screen flex items-center justify-center bg-blue-100">
<div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-lg">
    <img src="/images/missionaccomplished.png" alt="chc" />
<p className="text-lg text-red-500 mb-6">
You just scanned a random QR code… <br />
What if this wasn’t safe? 👀
</p>
<p className="text-md text-slate-600 mb-8">
Hackers could’ve sent you to a fake login page, stolen your details,
or even tried to download malware.
</p>
<div className="bg-blue-100 text-blue-700 rounded-md p-3 mb-6">
<strong>Lesson:</strong> Never scan unknown QR codes.
</div>
<button
onClick={() => alert("Now you know better! 🚀")}
className="px-6 py-3 bg-blue-500 text-white rounded-full font-semibold hover:bg-red-600"
>
Okay, I get it ✅
</button>
<div className="mt-6 text-xs text-slate-400">Demo by Cyber Risk Team — for training only.</div>
</div>
</div>
        </section>

    )
}

export default Home