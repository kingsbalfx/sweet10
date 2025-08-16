export default function Home(props) {
  return (
    <main style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',flexDirection:'column',fontFamily:'Inter, Arial, sans-serif'}}>
      <h1>Welcome</h1>
      <p>{props.message || 'You are signed in.'}</p>
    </main>
  )
}




export async function getServerSideProps({ req }) {
  // Simplified: don't redirect to /login if no auth cookie.
  // Return a friendly message for public users.
  try {
    const cookieHeader = req.headers?.cookie || '';
    const isAuthed = /session_token|session|token|admin|jwt|supabase-auth-token/i.test(cookieHeader);
    return {
      props: {
        message: isAuthed ? 'Hello — project home page — you are authenticated.' : 'Hello — project home page — you are not signed in.'
      }
    };
  } catch (err) {
    return {
      props: {
        message: 'Hello — project home page (error checking auth).'
      }
    };
  }
}
