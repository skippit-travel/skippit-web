import React from 'react';

import Header from 'components/layout/header/Header';

export default {
  title: 'Layout/Default/Header',
  component: Header,
};

const Template = (args) => <Header {...args} />;

export const NonAuthenticated = Template.bind({});
NonAuthenticated.args = {
};
