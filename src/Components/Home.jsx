import React, { useEffect, useRef, useState } from 'react'
import "../style/Home.css"
import { FaLongArrowAltRight } from 'react-icons/fa'
import { HashLink } from 'react-router-hash-link'
import ImageSlider from './ImageSlider'
import BrandShowcase from './BrandShowcase/BrandShowcase'

const Home = () => {
  const thirdParaRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (thirdParaRef.current) {
        // Instantly scroll to the thirdPara section
        thirdParaRef.current.scrollIntoView({ behavior: "auto", block: "start" });
  
        // Trigger the animation
        setTimeout(() => {
          setIsVisible(true);
        }, 100); // small delay for smoother trigger
      }
    }, 6000);
  
    return () => clearTimeout(timer);
  }, []);
  

  return (
    <>
    <ImageSlider />
      {/* <section id="first" className='firstPara'>
        <div className='heading'>
          <div >
            <h1>SD UTILITY PRIVATE LIMITED</h1>
            <h4>Integrated Facility Management Company</h4>
          </div>
          <div className='AppDownload'>
            <p>Get seamless access to all our services at your fingertips.</p>
            <button>Download Our App</button>
          </div>
        </div>
        <div className='profileImage'>
          <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743596947/image_jcricc.png" alt="profile" />
        </div>

      </section> */}
     
      <section  ref={thirdParaRef} id="third" className={`thirdPara fade-in-section ${isVisible ? 'is-visible' : ''}`}>
        <div className='thirdParaArticle'>
          <h1>Industries We Serve</h1>
          <p>Organizations across sectors trust F Standard to deliver reliable facility management, housekeeping, and maintenance solutions tailored to their unique operational needs.</p>
        </div>
        <div className='thirdParawork'>
          <div className="workapp">
            <HashLink smooth to="/services#GeneralServices">
              <div className="workName">
                <img src="https://res.cloudinary.com/dubas1cwu/image/upload/v1763017045/genarel_fs3zho.png" alt="workName" />
                <p>General Services</p>
              </div></HashLink>
            <HashLink smooth to="/services#TechnicalServices">
              <div className="workName">
                <img src="https://res.cloudinary.com/dubas1cwu/image/upload/v1763017268/ChatGPT_Image_Nov_13_2025_12_30_50_PM_vz4o2e.png" alt="workName" />
                <p>Technical Services</p>
              </div>
            </HashLink>
            <HashLink smooth to="/services#SoftServices"><div className="workName">
              <img src="https://res.cloudinary.com/dubas1cwu/image/upload/v1763017481/ChatGPT_Image_Nov_13_2025_12_34_13_PM_mh754b.png" alt="workName" />
              <p>Soft Services</p>
            </div>
            </HashLink>
            </div>
        </div>
      </section>
      <section className='fourPara'>
        <h1>Empowering Businesses with Excellence</h1>
        <div className='allClient'>
          <div className="firstFourPara">
            <h3>Banks</h3>
            <div className='gridCover'>
              <div className='bankName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748184/image_7_ie753o.png" alt="bankName" />
              </div>
              <div className='bankName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748201/image_8_a5zjii.png" alt="bankName" />
              </div>
              <div className='bankName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748238/Screenshot_2025-04-04_115313_orvmow.png" alt="bankName" />
              </div>
              <div className='bankName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748213/Screenshot_2025-04-04_115146_cczoku.png" alt="bankName" />
              </div>
              <div className='bankName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748225/Screenshot_2025-04-04_115209_kkjcjy.png" alt="bankName" />
              </div>
            </div>
          </div>
          <div className="secondFourPara">
            <h3>Manufacturers</h3>
            <div className='gridCover'>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748310/Screenshot_2025-04-04_115504_uflepk.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748323/Screenshot_2025-04-04_115521_ilibgp.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748329/Screenshot_2025-04-04_115533_boirfn.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748343/Screenshot_2025-04-04_115549_zu86ku.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748353/Screenshot_2025-04-04_115604_r198et.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748367/Screenshot_2025-04-04_115617_akpoga.png" alt="manName" />
              </div>
              <div className='manName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748379/Screenshot_2025-04-04_115629_evpfem.png" alt="manName" />
              </div>
            </div>
          </div>
          <div className="thirdFourPara">
            <h3>Hospitals</h3>
            <div className='gridCover'>
              <div className='hosName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748259/Screenshot_2025-04-04_115740_q7upyq.png" alt="hosName" />
              </div>
              <div className='hosName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748267/Screenshot_2025-04-04_115752_n9pr94.png" alt="hosName" />
              </div>
              <div className='hosName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748276/Screenshot_2025-04-04_115805_hu9ovr.png" alt="hosName" />
              </div>
              <div className='hosName'>
                <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743748295/Screenshot_2025-04-04_115818_pzlztk.png" alt="hosName" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <BrandShowcase />
      
    </>

  )
}

export default Home