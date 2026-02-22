import React, { createContext, useContext, useState } from 'react'

const SessionContext = createContext({});

export default function App() {
  const session = useState({ page: 'home' })
  return (
    <SessionContext.Provider value={session}>
      <AppHeader />
      <AppBody />
      <AppFooter />
    </SessionContext.Provider>
  );
}

function AppHeader() {
  const [_, setSession] = useContext(SessionContext);
  return (
    <>
      <a href="#home" onClick={(e) => setSession({ page: "home" })}>
        Beranda
      </a>
      &nbsp; &nbsp;
      <a href="#profile" onClick={(e) => setSession({ page: "profile" })}>
        Profil
      </a>
      &nbsp; &nbsp;
      <a href="#contact"
      onClick={e => setSession({ page: 'contact' })}>
        Kontak
      </a>
    </>
  );
}

function AppFooter() {
  return <></>;
}


function AppBody() {
  const [ session ] = useContext(SessionContext)

  const routes = {
    error: <Error />,
    home: <Home />,
    profile: <Profile />,
  };
  return routes[session.page] ?? routes.error;
}

function Error() {
  const [session, setSession] = useContext(SessionContext);
  return (
    <>
      <h1>Halaman Error</h1>
      <p>Halaman "{session.page}" tidak ditemukan.</p>
      <a href="#home" onClick={(e) => setSession({ page: "home" })}>
        Kembali ke beranda
      </a>
    </>
  );
}


function Home() {
  return (
    <>
      <h1>Halaman Beranda</h1>
    </>
  );
}
function Profile() {
  return <></>;
}
