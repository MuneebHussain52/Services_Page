export default function App() {
  return (
    <div className="flex flex-col bg-gradient-to-tl from-white via-slate-400   to-slate-500">
      <header className="flex flex-col items-center bg-gradient-to-tr from-blue-700  via-red-400 to-blue-400 hover:bg-gradient-to-r hover:from-blue-700 hover:via-red-400 hover:to-blue-400 pb-7 pt-3 font-bold text-[32px]">
        <h1>MHA Water Company</h1>
        <p>Pure. Safe. Reliable.</p>
      </header>

      <section className=" flex flex-col border items-center  rounded-lg p-5 w-fit ml-[20%] mt-[2%] hover:shadow-2xl bg-gradient-to-br from-yellow-700  via-cyan-400 to-red-400   hover:bg-gradient-to-r hover:from-yellow-700  hover:via-cyan-400 hover:to-red-400   flex-wrap gap-3  justify-center">
        <h2 className="text-[32px] font-bold">Our Services</h2>
        <p>
          At MHA Water Company, we provide clean and safe drinking water with
          reliable delivery and sustainable solutions for homes, offices, and
          industries.
        </p>
      </section>

      <section className="flex flex-row justify-center m-[2%]  ">
        <div className="flex flex-col border items-center  rounded-lg   hover:shadow-2xl   hover:bg-gradient-to-tr from-blue-700  via-red-400 to-blue-400   flex-wrap gap-3  h-[300px] mr-[2%] pl-[2%] pr-[2%] pt-[3%] ">
          <h3>Water Delivery</h3>
          <p>Scheduled delivery of fresh, purified water to your doorstep.</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Book Now
          </button>
        </div>

        <div className="flex flex-col border items-center  rounded-lg   hover:shadow-2xl   hover:bg-gradient-to-tr from-blue-700  via-red-400 to-blue-400   flex-wrap gap-3 mr-[2%] pl-[2%] pr-[2%] pt-[3%] ">
          <h3>Water Filtration</h3>
          <p>Advanced filtration systems to ensure your water stays pure.</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Learn More
          </button>
        </div>

        <div className="flex flex-col border items-center  rounded-lg   hover:shadow-2xl   hover:bg-gradient-to-tr from-blue-700  via-red-400 to-blue-400   flex-wrap gap-3 pl-[2%] pr-[2%] pt-[3%]  ">
          <h3>Industrial Supply</h3>
          <p>Bulk water solutions for factories and large organizations.</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Get Quote
          </button>
        </div>
      </section>

      <section className="flex flex-col items-center hover:bg-gradient-to-r hover:from-yellow-700 hover:via-cyan-400 hover:to-blue-400   pb-[2%] pt-[2%] border p-5 flex-wrap rounded-lg w-fit justify-center ml-[30%] mt-[2%] pl-[4%] pr-[4%]  ">
        <h2 className="text-[32px] font-bold">What Our Clients Say</h2>
        <p>
          “MHA Water Company always delivers on time, and the water quality is
          excellent. Highly recommended!”
        </p>
      </section>

      <footer className="flex flex-col items-center hover:shadow-2xl    hover:bg-gradient-to-r hover:from-blue-700 hover:via-red-400 hover:to-blue-400   pb-7 pt-4 mt-[2.5%] border  flex-wrap rounded-lg   ">
        <h2>Get in Touch</h2>
        <p>Have questions? Need water delivered? We’re here for you.</p>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg ">
          Contact Us
        </button>
      </footer>
    </div>
  );
}
