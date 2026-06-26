export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-6 mt-10">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        
        
        <div>
          <h2 className="text-xl font-bold">Job way</h2>
          <p className="text-gray-400 mt-2">
            
          </p>
        </div>
    
        <div>
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300">Facebook</a>
            <a href="#" className="hover:text-gray-300">Twitter</a>
            <a href="#" className="hover:text-gray-300">Instagram</a>
          </div>
        </div>

      </div>

      
      <div className="text-center text-gray-500 mt-6 border-t border-gray-700 pt-4">
        © 2026 Job way. All rights reserved.
      </div>
      
    </footer>
  );
}
