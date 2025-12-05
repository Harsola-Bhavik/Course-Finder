import { Suspense } from 'react';

const SplineBackground = () => {
  return (
    <div className="spline-container">
      <Suspense fallback={<div className="spline-loading">Loading 3D Scene...</div>}>
        {/* Animated 3D geometric shapes using CSS */}
        <div className="geometric-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
        
        {/* Floating particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default SplineBackground;