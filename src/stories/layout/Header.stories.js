import React from 'react';
import { dummyFunc } from 'stories/helpers';
import Header from 'components/layout/header/Header';

const meta = {
  title: 'Layout/Default/Header',
  component: Header,
};
export default meta;

export const NonAuthenticated = {
  args: {
    isAuthenticated: false,
    onLogout: dummyFunc,
  }
};

export const Authenticated = {
  args: {
    isAuthenticated: true,
    onLogout: dummyFunc,
  }
};