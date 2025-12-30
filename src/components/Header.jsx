import Category from "./Category";

const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center bg-slate-500 py-5 px-10">
        <h1 className="text-5xl font-bold">News App</h1>
        <input
          className="w-3/12 py-5 px-10 text-white font-semibold text-2xl border-2 border-black rounded-2xl "
          type="text"
          placeholder="Search news"
        />
      </div>
      
    </>
  );
};

export default Header;
