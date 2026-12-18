
// import React, { useEffect, useState } from "react";
// import "./OfferPopup.css";

// const offers = [
//   {
//     discount: "10%",
//     title: "A Special Welcome Gift",
//     subtitle: "Your first booking just got better.",
//     badge: "WELCOME OFFER",
//     button: "CLAIM MY 10% OFF",
//     image:
//       "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000&q=85",
//   },
//   {
//     discount: "15%",
//     title: "Your Dream Getaway Awaits",
//     subtitle: "Enjoy an exclusive discount on your stay.",
//     badge: "LIMITED TIME OFFER",
//     button: "UNLOCK 15% OFF",
//     image:
//       "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1000&q=85",
//   },
//   {
//     discount: "20%",
//     title: "Make Your Next Stay Special",
//     subtitle: "A little luxury, at an even better price.",
//     badge: "EXCLUSIVE DEAL",
//     button: "GET 20% OFF",
//     image:
//       "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=85",
//   },
// ];

// const OfferPopup = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [offer, setOffer] = useState(offers[0]);
//   const [submitted, setSubmitted] = useState(false);

//   useEffect(() => {
//     // Choose a random offer on every page visit
//     const randomOffer =
//       offers[Math.floor(Math.random() * offers.length)];

//     setOffer(randomOffer);

//     // Open popup after 5 seconds
//     const timer = setTimeout(() => {
//       setIsOpen(true);
//     }, 5000);

//     // Close popup when component unmounts
//     return () => clearTimeout(timer);
//   }, []);

//   // Close on Escape key
//   useEffect(() => {
//     if (!isOpen) return;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("keydown", handleKeyDown);

//     return () =>
//       document.removeEventListener("keydown", handleKeyDown);
//   }, [isOpen]);

//   // Prevent background scrolling
//   useEffect(() => {
//     if (!isOpen) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [isOpen]);

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     // UI only for now.
//     // Connect your backend API here later.
//     setSubmitted(true);
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       className="offer-overlay"
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget) {
//           setIsOpen(false);
//         }
//       }}
//     >
//       <div
//         className="offer-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="offer-heading"
//       >
//         <button
//           className="offer-close"
//           onClick={() => setIsOpen(false)}
//           aria-label="Close offer popup"
//           type="button"
//         >
//           &times;
//         </button>

//         {/* LEFT PROMOTIONAL SECTION */}
//         <div
//           className="offer-visual"
//           style={{
//             backgroundImage: `url("${offer.image}")`,
//           }}
//         >
//           <div className="offer-visual-overlay"></div>

//           <div className="offer-visual-content">
//             <span className="offer-badge">
//               ✦ {offer.badge}
//             </span>

//             <p className="offer-small-text">
//               SOMETHING SPECIAL FOR YOU
//             </p>

//             <h2>
//               GET
//               <span>{offer.discount}</span>
//               OFF
//             </h2>

//             <p className="offer-visual-subtitle">
//               {offer.title}
//             </p>

//             <div className="offer-divider"></div>

//             <p className="offer-visual-description">
//               {offer.subtitle}
//             </p>

//             <div className="offer-bottom-note">
//               ✨ Make memories. Travel more. Spend less.
//             </div>
//           </div>
//         </div>

//         {/* RIGHT FORM SECTION */}
//         <div className="offer-form-section">
//           {!submitted ? (
//             <>
//               <div className="offer-form-header">
//                 <span className="offer-icon">✦</span>

//                 <p className="offer-eyebrow">
//                   A LITTLE SOMETHING FOR YOU
//                 </p>

//                 <h3 id="offer-heading">
//                   Your Next Escape
//                   <span> Starts Here!</span>
//                 </h3>

//                 <p className="offer-description">
//                   Sign up today and unlock your exclusive
//                   welcome discount on your next booking.
//                 </p>
//               </div>

//               <form
//                 className="offer-form"
//                 onSubmit={handleSubmit}
//               >
//                 <div className="offer-input-group">
//                   <label htmlFor="offer-name">
//                     Full Name
//                   </label>
//                   <input
//                     id="offer-name"
//                     type="text"
//                     placeholder="Enter your full name"
//                     required
//                     autoComplete="name"
//                   />
//                 </div>

//                 <div className="offer-input-group">
//                   <label htmlFor="offer-phone">
//                     Phone Number
//                   </label>
//                   <input
//                     id="offer-phone"
//                     type="tel"
//                     placeholder="Enter your phone number"
//                     required
//                     autoComplete="tel"
//                     pattern="[0-9+() -]{7,20}"
//                   />
//                 </div>

//                 <div className="offer-input-group">
//                   <label htmlFor="offer-email">
//                     Email Address
//                   </label>
//                   <input
//                     id="offer-email"
//                     type="email"
//                     placeholder="Enter your email address"
//                     required
//                     autoComplete="email"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="offer-submit"
//                 >
//                   {offer.button}
//                   <span>→</span>
//                 </button>

//                 <p className="offer-privacy">
//                   🔒 Your information is safe with us.
//                   We respect your privacy.
//                 </p>
//               </form>
//             </>
//           ) : (
//             <div className="offer-success">
//               <div className="offer-success-icon">✓</div>
//               <h3>You're Almost There!</h3>
//               <p>
//                 Thank you for your interest!
//                 Our team will be in touch soon.
//               </p>
//               <button
//                 className="offer-submit"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Continue Exploring →
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OfferPopup;



import React, { useEffect, useState } from "react";
import {
  FaTimes,
  FaGift,
  FaArrowRight,
  FaLock,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";
import "./OfferPopup.css";

const offers = [
  {
    discount: "10%",
    title: "Your Perfect Escape",
    subtitle: "A beautiful getaway deserves a beautiful offer.",
    badge: "WELCOME PRIVILEGE",
    button: "CLAIM YOUR 10% DISCOUNT",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=90",
    accent: "#dfbd87",
  },
  {
    discount: "15%",
    title: "Luxury Within Reach",
    subtitle: "Experience extraordinary stays for less.",
    badge: "EXCLUSIVE OFFER",
    button: "UNLOCK YOUR 15% OFFER",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=90",
    accent: "#e5c18d",
  },
  {
    discount: "20%",
    title: "Escape The Ordinary",
    subtitle: "More luxury. More memories. More savings.",
    badge: "SPECIAL PRIVILEGE",
    button: "GET YOUR 20% DISCOUNT",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=90",
    accent: "#dfbd87",
  },
];

const OfferPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [offer, setOffer] = useState(offers[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const randomOffer =
      offers[Math.floor(Math.random() * offers.length)];

    setOffer(randomOffer);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);

    return () =>
      document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your backend API here.
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="luxury-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          setIsOpen(false);
        }
      }}
    >
      <div
        className="luxury-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="luxury-heading"
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="luxury-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
        >
          <FaTimes />
        </button>

        {/* LEFT IMAGE / OFFER */}
        <div
          className="luxury-image"
          style={{
            backgroundImage: `url("${offer.image}")`,
          }}
        >
          <div className="luxury-image-shade" />

          <div className="luxury-image-content">

            <div className="luxury-top-label">
              <FaStar />
              <span>{offer.badge}</span>
            </div>

            <div className="luxury-main-offer">
              <p className="luxury-pre-title">
                A LITTLE LUXURY, JUST FOR YOU
              </p>

              <h2>
                GET
                <span>{offer.discount}</span>
                <small>OFF</small>
              </h2>

              <div className="luxury-gold-line" />

              <h3 style={{color:"#eed443cb"}}>{offer.title}</h3>

              <p className="luxury-image-description">
                {offer.subtitle}
              </p>
            </div>

            <div className="luxury-image-footer">
              <span className="luxury-footer-icon">
                <FaGift />
              </span>
              <div>
                <strong>Your next getaway awaits.</strong>
                <small>Make every stay unforgettable.</small>
              </div>
            </div>
          </div>

          <div className="luxury-image-corner">
            EXCLUSIVE
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="luxury-form-panel">

          {!submitted ? (
            <>
              <div className="luxury-form-header">

                <div className="luxury-gift-icon">
                  <FaGift />
                </div>

                <span className="luxury-overline">
                  EXCLUSIVE WELCOME PRIVILEGE
                </span>

                <h3 id="luxury-heading">
                  Vacation
                  <span> Awaits You.</span>
                </h3>

                <p>
                  Your dream stay is just one step away.
                  Share your details and enjoy a special
                  welcome offer on your next booking.
                </p>
              </div>

              <div className="luxury-benefits">
                <div>
                  <FaCheckCircle />
                  <span>Exclusive savings</span>
                </div>
                <div>
                  <FaCheckCircle />
                  <span>Memorable stays</span>
                </div>
              </div>

              <form
                className="luxury-form"
                onSubmit={handleSubmit}
              >

                <div className="luxury-field">
                  <label htmlFor="luxury-name">
                    YOUR FULL NAME
                  </label>

                  <div className="luxury-input-wrap">
                    <FaUser />
                    <input
                      id="luxury-name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="luxury-field">
                  <label htmlFor="luxury-phone">
                    PHONE NUMBER
                  </label>

                  <div className="luxury-input-wrap">
                    <FaPhoneAlt />
                    <input
                      id="luxury-phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      pattern="[0-9+() -]{7,20}"
                      required
                    />
                  </div>
                </div>

                <div className="luxury-field">
                  <label htmlFor="luxury-email">
                    EMAIL ADDRESS
                  </label>

                  <div className="luxury-input-wrap">
                    <FaEnvelope />
                    <input
                      id="luxury-email"
                      type="email"
                      placeholder="Enter your email address"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="luxury-submit"
                >
                  <span>{offer.button}</span>
                  <FaArrowRight />
                </button>

                <div className="luxury-privacy">
                  <FaLock />
                  <span>
                    Your details are safe and secure with us.
                  </span>
                </div>

              </form>

              <div className="luxury-bottom-note">
                <span />
                A SPECIAL OFFER, CREATED FOR YOU
                <span />
              </div>
            </>
          ) : (
            <div className="luxury-success">
              <div className="luxury-success-icon">
                <FaCheckCircle />
              </div>

              <span>THANK YOU</span>

              <h3>
                Your Escape
                <br />
                Awaits!
              </h3>

              <p>
                Thank you for sharing your details.
                Our team will connect with you soon.
              </p>

              <button
                className="luxury-submit"
                onClick={() => setIsOpen(false)}
              >
                CONTINUE EXPLORING
                <FaArrowRight />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OfferPopup;
