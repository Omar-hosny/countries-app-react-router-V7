const Footer = () => {
  const year = 2025;
  return (
    <footer className="w-full h-16 bg-gray-100">
      <div className="w-full  mx-auto flex items-center justify-center h-full">
        <div>
          © {year} React Router v7. Developed by{" "}
          <span className="font-medium text-blue-500">Omar Hosny</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
