import React, { useState, useRef, useEffect } from "react";
import { connect } from 'react-redux';
import Logo from "../assets/Logo.png"
import { NavLink } from "react-router-dom";
import "../styles/components/header.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown, faAngleUp, faBars, faClose, faCross } from "@fortawesome/free-solid-svg-icons";
const Header = ({ dispatch }) => {
  const [openDropdown, setopenDropdown] = useState(false);
  const [openMenu, setopenMenu] = useState(false);

  return (
    <>
      <header className="headerDiv">
        <div className="d-flex justify-content-between align-items-center  p-3 px-sm-5">
            
            <div>
              <img  className="headerLogo" src={Logo} />
            </div>
            <div className="d-none d-xl-flex justify-content-between ml-5" style={{ width: '50%' }}>
              <div>
                <NavLink exact to="/" className="nav-link" >
                  Home
                </NavLink>
              </div>
              <div>
                <NavLink exact to="/OurMakhanas" className="nav-link" >
                  Our Makhanas
                </NavLink>
              </div>
              <div>
                <NavLink exact to="/Testimonails" className="nav-link" >
                  Testimonials
                </NavLink>
              </div>
              <div>
                <div className={`nav-link`} style={{ cursor: 'pointer' }} onClick={() => { setopenDropdown(!openDropdown) }}>
                  {
                    openDropdown ?
                    <div className="d-flex align-items-center justify-content-center">
                    <div>
                    Know More 
                     </div>
                     <div className=" ml-2 downArrow">
                     <FontAwesomeIcon  icon={faAngleUp} />
                     </div>
                   </div>
                   :
                    <div className="d-flex align-items-center justify-content-center">
                    <div>
                    Know More 
                     </div>
                     <div  className=" ml-2 downArrow">
                     <FontAwesomeIcon  icon={faAngleDown} />
                     </div>
                   </div>
                  }
                  {
                    openDropdown &&
                    <div style={{position:'absolute',background:'white',border:'1px solid rgba(18,18,18, 0.2)'}}>
                      <div className="px-4 py-2">
                        <NavLink exact to="/AboutUs" className="nav-link" style={{textAlign:'center'}} >
                          About Us
                        </NavLink>
                      </div>
                      <div className="px-4 py-2">
                        <NavLink exact to="/Benefits" className="nav-link" style={{textAlign:'center'}} >
                          Benefits
                        </NavLink>
                      </div>
                      <div className="px-4 py-2">
                        <NavLink exact to="/Recipes" className="nav-link" style={{textAlign:'center'}} >
                          Recipes
                        </NavLink>
                      </div>
                    </div>
                  }

                </div>
              </div>
              <div>
                <NavLink exact to="/ContactUs" className="nav-link" >
                  Contact Us
                </NavLink>
              </div>
            </div>
            <div className=" d-xl-none d-flex" 
            style={{cursor:'pointer',width:50}}
            onClick={()=>{setopenMenu(!openMenu)}}>
              {
                openMenu ?
                <FontAwesomeIcon icon={faClose} />
                :
                <FontAwesomeIcon icon={faBars} />
              }
              
            </div>
        </div>
        {
          openMenu &&
          <div style={{background:'white',position:'absolute',
          height:'100%',width:250,border:'1px solid rgba(18,18,18, 0.2)',right:0,zIndex:1}}>
             <div className="" style={{ width:'100%',textAlign:'center' }}>
              <div style={{padding:15}} onClick={()=>{setopenMenu(false)}}>
                <NavLink exact to="/" className="sub-nav-link" >
                  Home
                </NavLink>
              </div>
              <div style={{padding:15}} onClick={()=>{setopenMenu(false)}}>
                <NavLink exact to="/OurMakhanas" className="sub-nav-link" >
                  Our Makhanas
                </NavLink>
              </div>
              <div style={{padding:15}} onClick={()=>{setopenMenu(false)}}>
                <NavLink exact to="/Testimonails" className="sub-nav-link" >
                  Testimonials
                </NavLink>
              </div>
              <div style={{padding:15}} >
                <div className={`sub-nav-link`} style={{ cursor: 'pointer' }} onClick={() => { setopenDropdown(!openDropdown) }}>
                  {
                    openDropdown ?
                      <div className="d-flex align-items-center justify-content-center">
                       <div>
                       Know More 
                        </div>
                        <div className="ml-2 downArrow">
                        <FontAwesomeIcon  icon={faAngleUp} />
                        </div>
                      </div>
                      :
                       <div className="d-flex align-items-center justify-content-center">
                       <div>
                       Know More 
                        </div>
                        <div  className="ml-2 downArrow">
                        <FontAwesomeIcon  icon={faAngleDown} />
                        </div>
                      </div>
                  }
                  {
                    openDropdown &&
                    <div>
                      <div className="px-4 py-2" onClick={()=>{setopenMenu(false)}}>
                        <NavLink exact to="/AboutUs" className="sub-nav-link" >
                          About Us
                        </NavLink>
                      </div>
                      <div className="px-4 py-2" onClick={()=>{setopenMenu(false)}}>
                        <NavLink exact to="/Benefits" className="sub-nav-link" >
                          Benefits
                        </NavLink>
                      </div>
                      <div className="px-4 py-2" onClick={()=>{setopenMenu(false)}}>
                        <NavLink exact to="/Recipes" className="sub-nav-link" >
                          Recipes
                        </NavLink>
                      </div>
                    </div>
                  }

                </div>
              </div>
              <div style={{padding:15}} onClick={()=>{setopenMenu(false)}}>
                <NavLink exact to="/ContactUs" className="sub-nav-link" >
                  Contact Us
                </NavLink>
              </div>
            </div>
          </div>
        }

      </header>
    </>
  );
};

export default connect()(Header);
