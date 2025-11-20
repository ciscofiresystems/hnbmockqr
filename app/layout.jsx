import '../styles/globals.css';
import { Analytics } from "@vercel/analytics/next"
// // import Footer from '../components/Footer.jsx'
// // import SideConnect from '../components/SideConnect.jsx'

// CHECK AGAIN
// export const metadata = {
//     title: "Print City Lanka",
//     description: "Printing & Design Services",
//     openGraph: {
//         title: "Print City Lanka",
//         description: "Printing & Design Services",
//         url: "https://printcitylankasocials.vercel.app", 
//         siteName: "Print City Lanka",
//         images: [
//           {
//             url: "https://printcitylankasocials.vercel.app/images/web.png", // ✅ Full URL required!
//             width: 1200,
//             height: 630,
//             alt: "Print City Lanka",
//           },
//         ],
//         type: "website",
//       },
// }

const RootLayout = ({ children }) => {
    return (
        <html lang='en'>
            <head>
                {/* <link rel="icon" href="/favicon.ico" /> */}
            </head>
            <body>
                <main className='app'>
            <Analytics/>

                    {children}

                </main>

            </body>
        </html>
    )
}

export default RootLayout