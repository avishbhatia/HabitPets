import '../styles/globals.css'
import Head from 'next/head'
import { AuthProvider } from '../lib/authContext'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Habit Pets</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </>
  )
}
