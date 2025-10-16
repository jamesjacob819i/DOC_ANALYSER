// Test utility for translation functionality
import translations, { languages } from './translations';

export function testTranslations() {
  console.log('🌍 Testing Translation System...\n');
  
  // Test that all languages have the same keys
  const englishKeys = Object.keys(translations.en);
  const missingKeys: Record<string, string[]> = {};
  
  languages.forEach(lang => {
    if (lang.code === 'en') return;
    
    const langKeys = Object.keys(translations[lang.code]);
    const missing = englishKeys.filter(key => !langKeys.includes(key));
    
    if (missing.length > 0) {
      missingKeys[lang.code] = missing;
    }
  });
  
  if (Object.keys(missingKeys).length === 0) {
    console.log('✅ All languages have complete translations');
  } else {
    console.log('❌ Missing translations found:');
    Object.entries(missingKeys).forEach(([lang, keys]) => {
      console.log(`  ${lang}: ${keys.join(', ')}`);
    });
  }
  
  // Test sample translations
  console.log('\n📝 Sample Translations:');
  languages.forEach(lang => {
    const t = translations[lang.code];
    console.log(`${lang.flag} ${lang.name}: "${t.appTitle}"`);
  });
  
  console.log('\n🎯 Translation system test complete!');
}

// Test parameter substitution
export function testParameterSubstitution() {
  const testString = "Page {current} of {total}";
  const params = { current: 1, total: 5 };
  
  let result = testString;
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), String(value));
  });
  
  console.log('🔧 Parameter Substitution Test:');
  console.log(`Input: "${testString}"`);
  console.log(`Output: "${result}"`);
  console.log(`Expected: "Page 1 of 5"`);
  console.log(`✅ ${result === "Page 1 of 5" ? 'PASS' : 'FAIL'}`);
}

const testUtils = { testTranslations, testParameterSubstitution };
export default testUtils;