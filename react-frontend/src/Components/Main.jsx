import React from 'react';
import { Link } from 'react-router-dom';

const Main = () => {
  
  

    return (
        <div className="col-md-8 col-lg-6">
            <div className="p-5 text-center bg-dark text-light rounded-3 shadow">
                <h1 className='text-light mb-4'>Stock Prediction Portal</h1>
                <p className='text-light lead mb-4'>
                    Our Stock Prediction App uses advanced machine learning algorithms to analyze market trends and forecast stock prices with high accuracy. Whether you're a beginner or an experienced investor, the app provides real-time insights, data visualizations, and personalized alerts to help you make smarter investment decisions.
                </p>
                 <Link to="/dashboard" className="btn btn-primary">
                    Go to Dashboard
                </Link>
                
              
            </div>
        </div>
    );
}
export default Main;