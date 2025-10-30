import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import WriteArticle from "./pages/WriteArticle";
import BlogTitles from "./pages/BlogTitles";
import GenerateImages from "./pages/GenerateImages";
import RemoveBackground from "./pages/RemoveBackground";
import RemoveObjects from "./pages/RemoveObjects";
import ReviewResume from "./pages/ReviewResume";
import Community from "./pages/Community";
import {Toaster} from 'react-hot-toast'
import ReviewCode from "./pages/ReviewCode";



const App = () => {

  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="ai" element={<Layout/>} >
        <Route index element={<Dashboard/>} />
        <Route path="write-article" element={<WriteArticle/>} />
        <Route path="blog-titles" element={<BlogTitles/>} />
        <Route path="generate-images" element={<GenerateImages/>} />
        <Route path="remove-background" element={<RemoveBackground/>} />
        <Route path="remove-objects" element={<RemoveObjects/>} />
        <Route path="review-resume" element={<ReviewResume/>} />
        <Route path="code-review" element={<ReviewCode/>} />
        <Route path="community" element={<Community/>} />


        </Route>
      </Routes>
    </div>
  );
};

export default App;
