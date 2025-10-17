const Footer = () => {
  return (
    <footer className="flex flex-col py-12 px-5 mt-10 font-sans-serif">
      <div className="bg-gray-200 h-0.5 w-320 rounded-full"></div>
      <div className="flex justify-between p-12">
        <div>
          <h2 className="capitalize">resources</h2>
          <p className="bg-gray-500 bg-clip-text text-transparent mt-10 cursor-pointer">
            Find a Store
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="capitalize">help</h2>
          <p className="bg-gray-500 bg-clip-text text-transparent mt-10 capitalize cursor-pointer">
            get help
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointer">
            returns
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointer">
            contact us
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="capitalize">company</h2>
          <p className="bg-gray-500 bg-clip-text text-transparent mt-10 capitalize cursor-pointer">
            about nike
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointer">
            news
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointer">
            carrers
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointter">
            investors
          </p>
          <p className="capitalize bg-gray-500 bg-clip-text text-transparent cursor-pointer">
            sustainability
          </p>
        </div>
        <div>
          <button className="cursor-pointer">Egypt</button>
        </div>
      </div>
      <div className="flex justify-between">
        <ul className="flex justify-between space-x-6 bg-gray-500 bg-clip-text text-transparent cursor-pointer">
          <li>
            <span>
              © {new Date().getFullYear()} Nike, Inc. All rights reserved
            </span>
          </li>
          <li>
            <p>Terms of Use</p>
          </li>
          <li>
            <p>Privacy & Cookies Policy</p>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
