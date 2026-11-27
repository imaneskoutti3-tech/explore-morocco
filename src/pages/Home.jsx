function Home(){
    return (
        <main className="home">
            <div className="home-content">
                <p className="subtitle">
                    DISCOVER MOROCCO
                </p>
                <h1>Explore the Beauty of Morocco</h1>
                <p>
                    Discover amazing cities, beautiful landscapes,
                    and the rich culture of Morocco.
                </p>
                <a href="#destinations" className="btn">
                    Explore Destinations</a>
            </div>
            <div className="">
            <img
              src="./pages/moroccocasa.jpg"
              alt="Digital workspace"
              className="img-mo"
            />
          </div>
            <section id="destinations" className="destinations">
                <h2>Popular Destinations</h2>
                <div className="cards">
                    <article className="card">
                        <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=600&q=80" alt="Morocco city" />
                        <h3>Marrakech</h3>
                        <p>Discover Moroccan culture and colorful markets.</p>
                    </article>
                    <article className="card">
                        <img
                        src="https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=600&q=80"
                        alt="Blue city"
                        />
                        <h3>Chefchaouen</h3>
                        <p>Explore the beautiful blue streets of Morocco.</p>
                    </article>

                    <article className="card">
                        <img
                        src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=600&q=80"
                        alt="Desert landscape"
                        />
                        <h3>Sahara Desert</h3>
                        <p>Enjoy the magical landscapes of the desert.</p>
                    </article>
                </div>
            </section>
        </main>
    );
}
export default Home;