module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
     
        
          fontFamily: {
            'sans': ['ui-sans-serif' ,'system-ui'],
            'serif': ['ui-serif', 'Georgia'],
            'mono': ['ui-monospace' ,'SFMono-Regular'], 
            'display': ['Oswald'], 
            'body': ["Open Sans"],
                 
            
          },
        
      
      colors: {
        customBlue: '#1E40AF',   // Custom blue color
        customPink: '#D83973',   // Custom pink color
        customGreen: '#10B981',  // Custom green color
        lightGray: '#D1D5DB',    // Light gray color
        darkGray: '#374151'
        
      
    },
  },
  plugins: [],
}
}

