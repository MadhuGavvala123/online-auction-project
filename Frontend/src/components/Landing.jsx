// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import backgroundImage from '../assets/background.png';

// function Landing() {
//   const navigate = useNavigate();

//   const buttonStyle = {
//     padding: '12px 30px',
//     fontSize: '16px',
//     fontWeight: 'bold',
//     border: 'none',
//     background: 'linear-gradient(135deg, #ff7e5f, #feb47b)',
//     color: 'white',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     transition: 'all 0.3s ease, transform 0.2s ease-in-out',
//     boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
//     textTransform: 'uppercase',
//     //whiteSpace: 'nowrap',
//   };

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         minWidth: '100vw',
//         height: '100vh',
//         width: '100vw',
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         zIndex: 0,
//         backgroundImage: `url(${backgroundImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center center',
//        backgroundRepeat: 'no-repeat',
//         margin: 0,
//         padding: 0,
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//       }}
//     >
//       <div style={{
//         background: 'rgba(253, 220, 220, 0.85)',
//         borderRadius: '24px',
//         padding: '48px 32px',
//         boxShadow: '0 8px 32px rgba(240, 169, 193, 0.15)',
//         textAlign: 'center',
//         maxWidth: '450px',
//         width: '100%',
//         zIndex: 1,
//       }}>
//         <h1 style={{ marginBottom: '30px', fontSize: '3rem', color: 'black' }}>Buy & Sell</h1>
//         <p style={{ fontSize: '1.2rem', marginBottom: '30px', maxWidth: '80%', color: 'black', marginLeft: 'auto', marginRight: 'auto' }}>
//           Welcome to the ultimate online auction platform. Sign up to start selling or find the perfect deal!
//         </p>
//         <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
//           <button
//             onClick={() => navigate('/signin')}
//             style={buttonStyle}
//           >
//             Sign In
//           </button>
//           <button
//             onClick={() => navigate('/signup')}
//             style={buttonStyle}
//           >
//             Sign Up
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Landing;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/background.png';

function Landing() {
  const navigate = useNavigate();

  const buttonStyle = {
    padding: '13px 32px',
    fontSize: '14px',
    fontWeight: '700',
    border: '1px solid #c6a15b',
    background: '#c6a15b',
    color: '#10243a',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 0,
        backgroundImage: `linear-gradient(rgba(5, 17, 30, 0.65), rgba(5, 17, 30, 0.75)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        margin: 0,
        padding: '20px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(145deg, rgba(11, 25, 41, 0.97), rgba(28, 56, 82, 0.97))',
          border: '1px solid #c6a15b',
          borderRadius: '8px',
          padding: '55px 40px',
          boxShadow: '0 15px 45px rgba(0, 0, 0, 0.4)',
          textAlign: 'center',
          maxWidth: '520px',
          width: '100%',
          boxSizing: 'border-box',
          zIndex: 1,
        }}
      >
        <h1
          style={{
            marginBottom: '12px',
            fontSize: '42px',
            color: '#e4c783',
            fontWeight: '800',
            letterSpacing: '3px',
          }}
        >
          BUY & SELL
        </h1>

        <div
          style={{
            width: '65px',
            height: '3px',
            background: '#c6a15b',
            margin: '0 auto 28px',
          }}
        />

        <p
          style={{
            fontSize: '16px',
            lineHeight: '1.8',
            marginBottom: '35px',
            maxWidth: '400px',
            color: '#dce4ed',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Welcome to the ultimate online auction platform.
          Sign up to start selling or find the perfect deal!
        </p>

        <div
          style={{
            display: 'flex',
            gap: '18px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => navigate('/signin')}
            style={buttonStyle}
          >
            Sign In
          </button>

          <button
            onClick={() => navigate('/signup')}
            style={{
              ...buttonStyle,
              background: 'transparent',
              color: '#e4c783',
              border: '1px solid #c6a15b',
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;
