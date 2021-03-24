import PropTypes from 'prop-types';

export const EmailTranslationShape = PropTypes.shape({
  locale: PropTypes.string.isRequired,
  subject: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
});

export const EmailParamShape = PropTypes.shape({
  key: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
});

export const EmailTemplateTestShape = PropTypes.shape({
  locale: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  params: PropTypes.arrayOf(EmailParamShape),
});

export const EmailTemplateShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  event: PropTypes.string.isRequired,
  translations: PropTypes.arrayOf(EmailTranslationShape).isRequired,
  test: EmailTemplateTestShape,
});
