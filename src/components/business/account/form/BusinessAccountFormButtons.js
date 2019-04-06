import React from 'react';
import PropTypes from 'prop-types';
import withI18n from 'hoc/with-i18n';
import Button from 'components/general/button';

const BusinessAccountFormButtons = ({t, onBack, onSkip}) => (
	<div className="profile-edit__buttons">
		<div className="profile-edit__buttons-left">
			{
				onBack && <Button type="button" onClick={onBack}>{t("business.account.form.back")}</Button>
			}
		</div>
		<div className="profile-edit__buttons-right">
			{
				onSkip && <Button type="button" onClick={onSkip}>{t("business.account.form.skip")}</Button>
			}
			<Button type="submit" style={{marginLeft:"10px"}}>{t("business.account.form.next")}</Button>
		</div>
	</div>
);

BusinessAccountFormButtons.propTypes = {
	onBack: PropTypes.func,
	onSkip: PropTypes.func,
	showNext: PropTypes.bool,
	nextLabel: PropTypes.string
};

export default withI18n(BusinessAccountFormButtons);