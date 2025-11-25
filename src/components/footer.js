import React, { useState, useRef, useEffect } from "react";
import { connect } from 'react-redux';
import "../styles/components/footer.css";
const Footer = ({dispatch}) => {


return (
    <>
    <footer className="footer-section">
      <div className="footer-top-section">
        <div className="d-sm-flex justify-content-between">
          <div className="footer-flex-section">
            <div style={{textAlign:'center',fontWeight:'bold',fontSize:20,marginBottom:15}}>
              Quick links
            </div>
            <div style={{fontSize:20,paddingLeft:80}}>
              <div>
              <a className="quickLinks">
                PRIVACY & POLICY
              </a>
              </div>
              <div>
              <a className="quickLinks">
                TERMS OF SERVICES
              </a>
              </div>
              <div>
              <a className="quickLinks">
                REFUND AND CANCELLATION POLICY
              </a>
              </div>
              <div>
              <a className="quickLinks">
                SHIPPING POLICY
              </a>
              </div>
              <div>
              <a className="quickLinks">
                Blogs
              </a>
              </div>
            </div>
          </div>
          <div className="footer-flex-section">
          <div style={{textAlign:'center',fontWeight:'bold',fontSize:20,marginBottom:15}}>
            Customer Care
          </div>
          <div style={{fontSize:20,paddingLeft:80}}>
            <div>
            <div className="customerCare">
              <div>
              Phone Number - 0000000000
              </div>
              
            </div>
            </div>
            <div>
            <div className="customerCare">
              <div>
                Email - xyz@gmail.com
              </div>
              
            </div>
            </div>
          </div>
          </div>
        </div>
        {/* <div className="d-sm-flex justify-content-between mt-5">
          <div style={{width:'50%',fontSize:20,paddingLeft:80}}>
            <div>
            <a className="quickLinks">
              PRIVACY & POLICY
            </a>
            </div>
            <div>
            <a className="quickLinks">
              TERMS OF SERVICES
            </a>
            </div>
            <div>
            <a className="quickLinks">
              REFUND AND CANCELLATION POLICY
            </a>
            </div>
            <div>
            <a className="quickLinks">
              SHIPPING POLICY
            </a>
            </div>
            <div>
            <a className="quickLinks">
              Blogs
            </a>
            </div>
          </div>
          <div style={{width:'50%',fontSize:20,paddingLeft:80}}>
            <div>
            <div className="customerCare">
              <div>
              Phone Number - 0000000000
              </div>
              
            </div>
            </div>
            <div>
            <div className="customerCare">
              <div>
                Email - xyz@gmail.com
              </div>
              
            </div>
            </div>
          </div>
        </div> */}
      </div>
        <div className="d-flex justify-content-center align-items-center" style={{borderTop:'1px solid rgba(18,18,18,.75'}}>
          <div className="footer-top-section">
            <small>© 2024, </small>
            <small>HyKa</small>
            
          </div>
        </div>
    </footer>
    </>
  );
};

export default connect() (Footer);
