import React from 'react'
import { Link } from 'react-scroll';
import { HiOutlineArrowRight } from 'react-icons/hi';

const About = () => {
    return (
        <section className='about' id='about'>
            <div className='container'>
                <div className='banner'>
                    <div className='top'>
                        <h1 className='heading'>ABOUT US</h1>
                        <p>The only thing we're serious about is food.</p>
                    </div>
                    <p className='mid'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque dolor ex inventore veniam quaerat fugit obcaecati temporibus rerum nesciunt aliquid impedit adipisci quia beatae laborum qui vero voluptatibus similique, ipsa esse quam, quibusdam autem? Non vitae animi saepe porro, sapiente possimus corrupti quos, quasi deleniti aliquid quibusdam qui, officiis alias?Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores voluptate minima nobis impedit quasi illo obcaecati? Nam cumque dolorum cum?
                    </p>
                    <Link to={'/'}>Explore Menu 
                        <span>
                            <HiOutlineArrowRight />
                        </span>
                    </Link>
                </div>
                <div className='banner'>
                    <img src='/about.png' alt='about'/>
                </div>
            </div>
        </section>
    );
};

export default About;