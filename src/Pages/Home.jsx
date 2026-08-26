import React from 'react'
import Hero from '../Features/Home/components/Hero';
import TopCategories from '../Features/Home/components/TopCategories';
import TopProsucts from '../Features/Home/components/TopProsucts';

export default function Home() {


  return <>
<div className="home">

  <Hero/>
  <TopCategories/>
  <TopProsucts/>
</div>


  </>
}
