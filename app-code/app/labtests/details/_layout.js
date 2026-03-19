/**
 * APOLLO 24|7 - LAB TESTS DETAILS LAYOUT
 * Stack Navigation for all lab test detail pages
 */
import { Stack } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function LabTestsDetailsLayout() {
  return (
    <Stack 
      screenOptions={{ 
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Individual Test Detail Screens */}
      <Stack.Screen name="BloodTestDetail" options={{ title: 'Blood Tests' }} />
      <Stack.Screen name="DiabetesTestDetail" options={{ title: 'Diabetes Test' }} />
      <Stack.Screen name="ThyroidTestDetail" options={{ title: 'Thyroid Test' }} />
      <Stack.Screen name="HeartTestDetail" options={{ title: 'Heart Test' }} />
      <Stack.Screen name="LiverTestDetail" options={{ title: 'Liver Test' }} />
      <Stack.Screen name="KidneyTestDetail" options={{ title: 'Kidney Test' }} />
      <Stack.Screen name="VitaminTestDetail" options={{ title: 'Vitamin Test' }} />
      <Stack.Screen name="FertilityTestDetail" options={{ title: 'Fertility Test' }} />
      <Stack.Screen name="CancerTestDetail" options={{ title: 'Cancer Screening' }} />
      <Stack.Screen name="InfectionTestDetail" options={{ title: 'Infection Test' }} />
      <Stack.Screen name="AllergyTestDetail" options={{ title: 'Allergy Test' }} />
      <Stack.Screen name="ArthritisTestDetail" options={{ title: 'Arthritis Test' }} />
      
      {/* Popular Test Details */}
      <Stack.Screen name="CBCTestDetail" options={{ title: 'Complete Blood Count' }} />
      <Stack.Screen name="ThyroidProfileDetail" options={{ title: 'Thyroid Profile' }} />
      <Stack.Screen name="LFTTestDetail" options={{ title: 'Liver Function Test' }} />
      <Stack.Screen name="KFTTestDetail" options={{ title: 'Kidney Function Test' }} />
      <Stack.Screen name="LipidProfileDetail" options={{ title: 'Lipid Profile' }} />
      <Stack.Screen name="DiabetesScreeningDetail" options={{ title: 'Diabetes Screening' }} />
      
      {/* Health Package Details */}
      <Stack.Screen name="BasicHealthCheckupDetail" options={{ title: 'Basic Health Checkup' }} />
      <Stack.Screen name="AdvancedFullBodyDetail" options={{ title: 'Advanced Full Body' }} />
      <Stack.Screen name="ExecutiveHealthPackDetail" options={{ title: 'Executive Health Pack' }} />
      <Stack.Screen name="SeniorCitizenPackDetail" options={{ title: 'Senior Citizen Pack' }} />
      <Stack.Screen name="WomensWellnessDetail" options={{ title: 'Women\'s Wellness' }} />
      <Stack.Screen name="DiabetesCarePackDetail" options={{ title: 'Diabetes Care Pack' }} />
      
      {/* Full Body Package Details */}
      <Stack.Screen name="FullBodyGoldDetail" options={{ title: 'Full Body Checkup Gold' }} />
      <Stack.Screen name="FullBodyPlatinumDetail" options={{ title: 'Full Body Checkup Platinum' }} />
      <Stack.Screen name="UltimateWellnessDetail" options={{ title: 'Apollo Ultimate Wellness' }} />
      <Stack.Screen name="ExclusiveHealthDetail" options={{ title: 'Apollo Exclusive Health' }} />
      <Stack.Screen name="TotalWellnessDetail" options={{ title: 'Apollo Total Wellness' }} />
      <Stack.Screen name="IndiaFullHealthDetail" options={{ title: 'Apollo India Full Health Screen' }} />
      
      {/* Category Details */}
      <Stack.Screen name="ForWomenCategoryDetail" options={{ title: 'For Women' }} />
      <Stack.Screen name="ForMenCategoryDetail" options={{ title: 'For Men' }} />
      <Stack.Screen name="ForSeniorsCategoryDetail" options={{ title: 'For Seniors' }} />
      <Stack.Screen name="FullBodyCheckupsDetail" options={{ title: 'Full Body Checkups' }} />
      <Stack.Screen name="VitaminsNutritionDetail" options={{ title: 'Vitamins & Nutrition' }} />
      <Stack.Screen name="HormoneHealthDetail" options={{ title: 'Hormone Health' }} />
      <Stack.Screen name="FertilityCategoryDetail" options={{ title: 'Fertility' }} />
      <Stack.Screen name="ImmunityDetail" options={{ title: 'Immunity' }} />
      <Stack.Screen name="HairfallDetail" options={{ title: 'Hairfall' }} />
      <Stack.Screen name="SexualHealthDetail" options={{ title: 'Sexual Health' }} />
      <Stack.Screen name="PregnancyDetail" options={{ title: 'Pregnancy' }} />
      <Stack.Screen name="DiabetesCategoryDetail" options={{ title: 'Diabetes' }} />
      <Stack.Screen name="CardiacCategoryDetail" options={{ title: 'Cardiac' }} />
      <Stack.Screen name="ThyroidCategoryDetail" options={{ title: 'Thyroid' }} />
      <Stack.Screen name="BonesJointHealthDetail" options={{ title: 'Bones & Joint Health' }} />
      <Stack.Screen name="ObesityCategoryDetail" options={{ title: 'Obesity' }} />
      <Stack.Screen name="CancerCategoryDetail" options={{ title: 'Cancer' }} />
      <Stack.Screen name="ArthritisCategoryDetail" options={{ title: 'Arthritis' }} />
      <Stack.Screen name="WeightManagementDetail" options={{ title: 'Weight Management' }} />
      <Stack.Screen name="FitnessCategoryDetail" options={{ title: 'Fitness' }} />
      <Stack.Screen name="StressManagementDetail" options={{ title: 'Stress Management' }} />
      <Stack.Screen name="GutHealthDetail" options={{ title: 'Gut Health' }} />
      <Stack.Screen name="NutritionDeficiencyDetail" options={{ title: 'Nutrition Deficiency' }} />
      <Stack.Screen name="AlcoholCategoryDetail" options={{ title: 'Alcohol' }} />
      <Stack.Screen name="FeverInfectionDetail" options={{ title: 'Fever & Infection' }} />
      <Stack.Screen name="LiverCategoryDetail" options={{ title: 'Liver' }} />
      <Stack.Screen name="KidneyCategoryDetail" options={{ title: 'Kidney' }} />
      <Stack.Screen name="RespiratoryIssuesDetail" options={{ title: 'Respiratory Issues' }} />
      <Stack.Screen name="AllergiesCategoryDetail" options={{ title: 'Allergies' }} />
      <Stack.Screen name="HepatitisScreeningDetail" options={{ title: 'Hepatitis Screening' }} />
      <Stack.Screen name="BloodStudiesDetail" options={{ title: 'Blood Studies' }} />
      <Stack.Screen name="GeneticTestingDetail" options={{ title: 'Genetic Testing' }} />
      <Stack.Screen name="FoodAllergyIntoleranceDetail" options={{ title: 'Food Allergy & Intolerance' }} />
      
      {/* Pro Health Detail */}
      <Stack.Screen name="ProHealthSubscriptionDetail" options={{ title: 'ProHealth Subscription' }} />
      
      {/* My Orders Detail */}
      <Stack.Screen name="OrderHistoryDetail" options={{ title: 'Order History' }} />
    </Stack>
  );
}
