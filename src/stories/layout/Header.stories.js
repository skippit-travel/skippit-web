import React from 'react';
import { dummyFunc } from 'stories/helpers';
import Header from 'components/layout/header/Header';

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  title: 'Layout/Default/Header',
  component: Header,
};

const Template = (args) => <Header {...args} />;

export const NonAuthenticated = Template.bind({});
NonAuthenticated.args = {
  isAuthenticated: false,
  onLogout: dummyFunc,
};

export const Authenticated = Template.bind({});
Authenticated.args = {
  isAuthenticated: true,
  onLogout: dummyFunc,
};
