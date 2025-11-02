export type ScreenName =
  | 'welcome'
  | 'selectType'
  | 'signupApplicant'
  | 'signupCompany'
  | 'loginApplicant'
  | 'loginCompany'
  | 'adminSignupLogin'
  | 'adminSignup'
  | 'adminLogin'
  | 'adminDashboard'
  | 'adminModApplicants'
  | 'adminModCompanies';


  export type RootStackParamList = {
  Welcome: undefined;
  SelectType: undefined;
  AdminLogin: undefined;
  AdminDashboard: undefined;
};

export interface ScreenProps {
  onNavigate: (screen: ScreenName) => void;
}
