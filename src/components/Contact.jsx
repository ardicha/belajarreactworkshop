import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
        <p className="text-gray-600 mb-8">
          Interested in collaborating or just want to say hi? Feel free to reach out!
        </p>
        
        <div className="bg-blue-500 rounded-2xl p-8 md:p-12 shadow-lg shadow-blue-200">
          <h3 className="text-2xl font-semibold text-white mb-6">Let's work together!</h3>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a 
              href="mailto:ardicha@example.com" 
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
            >
              Email Me
            </a>
            <a 
              href="https://github.com/ardicha" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;