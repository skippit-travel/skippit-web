import React from 'react';

import Footer from 'components/layout/footer/Footer';

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  title: 'Layout/Default/Footer',
  component: Footer,
};

const Template = (args) => <Footer {...args} />;

export const NonAuthenticated = Template.bind({});
NonAuthenticated.args = {
};
