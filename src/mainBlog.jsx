import React from 'react';
import './styles/fonts.css';
import './styles/global.css';
import { mount } from './lib/boot';
import BlogApp from './BlogApp';

const data = window.__RUSH_BLOG__ || { type: 'index', posts: [] };

mount(
  <React.StrictMode>
    <BlogApp data={data} />
  </React.StrictMode>
);
