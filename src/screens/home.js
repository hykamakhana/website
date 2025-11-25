import React, { useState, useRef, useEffect } from "react";
import { connect } from 'react-redux';
import { Carousel } from 'react-bootstrap'; 
import "../styles/screens/home.css";
import gold from "../assets/Gold_3.webp";
import main from "../assets/Main_1.webp";
import diamond from "../assets/Diamond_3.webp";
import platinum from "../assets/Platinum_4.webp";
import silverMakhana from '../assets/Makhana_Silver.webp';
import goldMakhana from "../assets/Makhana_Gold.webp";
import diamondMakhana from "../assets/Makhana_Diamond.webp";
import platinumMakhana from "../assets/Makhana_Platinum.webp";
import silver100 from "../assets/silver_gold_diamond_platinum.webp";
import bgPic from "../assets/About_us_Banner.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import offerBg from "../assets/Chappan_Bhog_Banner_-_Offer_3.webp";
const Home = ({dispatch}) => {
const [activeIndex, setActiveIndex] = useState(0);
const [activeMakhanaIndex, setActiveMakhanaIndex] = useState(0);
const [activeIndex1, setActiveIndex1] = useState(null);
const offerSlides=[
  {offer:'Use Code CB45 to get 45% off on all makhana of Pack of 4, 6, 8 of 250g'},
  {offer:'Use Code CB45 to get 45% off on all makhana'}
]
const makhanaTypeSlides=[
  {img:main},
  {img:gold},
  {img:diamond},
  {img:platinum}
]
const data = [
  {img:silverMakhana,
    name:'Silver Makhana'
  },
  {img:goldMakhana,
    name:'Gold Makhana'
  },
  {img:diamondMakhana,
    name:'Diamond Makhana'
  },
  {img:platinumMakhana,
    name:'Platinum Makhana'
  },
  {img:silver100,
    name:'Silver Gold Diamond Platinum Makhana (100g)'
  },
  {img:silver100,
    name:'Silver Gold Diamond Platinum Makhana (250g)'
  },
]
const questions=[
  { question: `q1`, 
  answer: `a1` },
  { question: `q2`, 
  answer: `a2` },
  { question: `q3`, 
  answer: `a3`}
];
const testimonails=[
  {name:'Deepika K',
   desc:`Chappan Bhog Makhana is simply outstanding! It's a nutritious and delightful snack that I can't resist. The makhana is incredibly crunchy and full of natural goodness.`
  },
  {name:'Varun S',
   desc:`Chappan Bhog Makhana is simply outstanding! It's a nutritious and delightful snack that I can't resist. The makhana is incredibly crunchy and full of natural goodness.`
  },
  {name:'Aarav P',
   desc:`Chappan Bhog Makhana is simply outstanding! It's a nutritious and delightful snack that I can't resist. The makhana is incredibly crunchy and full of natural goodness.`
  },
  {name:'Riya M',
   desc:`Chappan Bhog Makhana is simply outstanding! It's a nutritious and delightful snack that I can't resist. The makhana is incredibly crunchy and full of natural goodness.`
  }
]
const handleSelect = (selectedIndex, e) => {
  setActiveIndex(selectedIndex);
};
const handleMakhanaSelect = (selectedIndex, e) => {
  setActiveMakhanaIndex(selectedIndex);
};
const toggleFAQ = (index) => {
  setActiveIndex1(index === activeIndex1 ? null : index);
};

return (
    <div style={{background:'#fcfbe7'}}>
    <div style={{background:'black',padding:10}}>
    <Carousel className="px-5" indicators={false}  interval={offerSlides.length === 0 ? null : 10000} activeIndex={activeIndex} onSelect={handleSelect}>
          {offerSlides.map((offerSlide,index) => (
            <Carousel.Item key={index} >
            <div className="slide d-lg-flex justify-content-around align-items-center">

              <div className="offerSlideText">
                {offerSlide.offer}
              </div>
              
            </div>
          
            </Carousel.Item>
          ))}
        </Carousel>
    </div>
    <div className="makhanaSlides">
    <Carousel indicators={true}  data-bs-ride="false"  interval={null}
    activeIndex={activeMakhanaIndex} onSelect={handleMakhanaSelect}>
          {makhanaTypeSlides.map((makhanaTypeSlide,index) => (
            <Carousel.Item key={index} >
            <div className="slide d-lg-flex justify-content-around align-items-center">
              <img style={{width:'100%',height:'100%'}} src={makhanaTypeSlide.img} />
            </div>
          
            </Carousel.Item>
          ))}
        </Carousel>
    </div>
    <div>
      <div className="pt-5" style={{textAlign:'center'}}>
        <h1 style={{fontWeight:'bold'}}>
          Our Products
        </h1>
      </div>
      <div className="CardWrapper container">
      {
        data && data.map((item,index)=>
        <>
       
       <div className="cardEditor" key={index}>
              <div className="cardStyle d-flex ">
              {
                    item.img &&
                <div className="postImage">
                  <img style={{width:'100%'}} src={`${item.img}`} />
                  </div>
                   }
                <div className="mt-3" style={{textAlign:'center'}}>
                  {
                    item.name &&
                      <h3 className="postName" >{item.name}</h3>
                  }
                </div>
              </div>
              </div>
       
        </>
        )
      }
       </div>
    </div>
    <div>
      <img style={{width:'100%'}} src={bgPic} />
    </div>
    <div className="my-5"  style={{textAlign:'center'}}>
      <h1 style={{fontWeight:'bold'}}>
      Benefits of Makhana
      </h1>
      <div className="pt-3 d-flex justify-content-center">
      <div className="homeFAQAccordian">
          {questions.map((question, index) => (
        <div
          key={index}
          className={`accordion-item ${activeIndex1 === index ? 'active' : ''}`}
        >
          <button className="accordion-question" onClick={() => toggleFAQ(index)}>
            <div style={{fontWeight:700,fontSize:18}}>
            {question.question}
            </div>
            
            <div className="icon">
              {activeIndex1 === index ? (
                <FontAwesomeIcon icon={faAngleUp} />
              ) : (
                <FontAwesomeIcon icon={faAngleDown} />
              )}
            </div>
          </button>
          <div className={`accordion-answer ${activeIndex1 === index ? 'active' : 'hidden'}`}>
            <p>{question.answer}</p>
          </div>
        </div>
      ))}
          </div>
      </div>
    </div>
    <div>
      <img style={{width:'100%'}} src={offerBg} />
    </div>
    <div className="my-5 container"  >
      <h1 style={{fontWeight:'bold',textAlign:'center'}}>
         Testimonials
      </h1>
      <div className="pt-3 pb-5 d-lg-flex justify-content-between">
           {
            testimonails.map((testimonail,index)=>(
              <div key={index} className="testimonailCard">
                  <div style={{fontWeight:'bold',fontSize:18,textAlign:'center'}}>
                    {testimonail.name}
                  </div>
                  <div className="mt-3">
                    {testimonail.desc}
                  </div>
              </div>
            ))
           }
      </div>
      <div className="d-flex justify-content-center pb-5">
         <button style={{background:'black',color:'white',border:'none',padding:'15px 30px'}}>
            View More
         </button>
      </div>
    </div>
    <div className="py-5" style={{background:'#4B5D47'}}>
      <h1 style={{fontWeight:'bold',textAlign:'center',color:'white'}}>
      Subscribe to our mail for upcoming exciting offers and discounts
      </h1>
      <div className="d-flex justify-content-center pt-5" >
         <button className="emailButton" style={{background:'white',color:'black',border:'1px solid black',padding:'15px 30px'}}>
            Email
         </button>
      </div>

    </div>
    </div>
  );
};

export default connect() (Home);
