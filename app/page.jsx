import Cursor from '@/components/Cursor';
import Effects from '@/components/Effects';
import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import Belief from '@/components/sections/Belief';
import Story from '@/components/sections/Story';
import People from '@/components/sections/People';
import Why from '@/components/sections/Why';
import Role from '@/components/sections/Role';
import Office from '@/components/sections/Office';
import Careers from '@/components/sections/Careers';
import Book from '@/components/sections/Book';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Cursor />
      <Effects />

      <Nav />

      <main>
        <Hero />
        <Belief />
        <Story />
        <People />
        <Why />
        <Role />
        <Office />
        <Careers />
        <Book />
      </main>

      <Footer />
    </>
  );
}
