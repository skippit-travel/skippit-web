import PropTypes from 'prop-types';
import styled from 'styled-components';
import React from 'react';
import withI18n from 'hoc/with-i18n';
import Button from 'components/general/button';

const Buttons = styled.div`
	margin-top:40px;
	display:flex;
	justify-content:space-between;
`;
const ButtonsLeft = styled.div`
	display:flex;
	justify-content:flex-start;
`;
const ButtonsRight = styled.div`
    display:flex;
    justify-content:flex-end;
`;

const BusinessAccountFormButtons = ({t, onBack, onSkip}) => (
	<Buttons>
		<ButtonsLeft>
			{
				onBack && <Button type="button" onClick={onBack}>{t("business.account.form.back")}</Button>
			}
		</ButtonsLeft>
		<ButtonsRight>
			{
				onSkip && <Button type="button" onClick={onSkip}>{t("business.account.form.skip")}</Button>
			}
			<Button type="submit" style={{marginLeft:"10px"}}>{t("business.account.form.next")}</Button>
		</ButtonsRight>
	</Buttons>
);

BusinessAccountFormButtons.propTypes = {
	onBack: PropTypes.func,
	onSkip: PropTypes.func,
	showNext: PropTypes.bool,
	nextLabel: PropTypes.string
};

export default withI18n(BusinessAccountFormButtons);