import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  useWindowDimensions,
  Image 
} from 'react-native';

export default function Company({navigation}) {
  const { width } = useWindowDimensions();
  const isDesktop = width > 768;

  // Shared padding based on screen size
  const horizontalPadding = isDesktop ? '10%' : 20;

  return (
    <ScrollView style={styles.container}>
      
    {/* --- NAVBAR --- */}
<View style={[styles.navbar, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
  
  {/* CLICKABLE LOGO */}
  <TouchableOpacity 
    onPress={() => navigation.replace('Homepage')} 
    style={styles.navLeft}
  >
    <Text style={styles.logoText}>WFL</Text>
    <Text style={styles.logoSubtext}>EQUIPMENT INTEGRATION CO.</Text>
  </TouchableOpacity>

  {isDesktop && (
    <View style={styles.navCenter}>
      <TouchableOpacity onPress={() => navigation.replace('Company')}>
        <Text style={styles.navLink}>Company</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() =>navigation.replace('Services')}>
        <Text style={styles.navLink}>Services</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.replace('Support')}>
        <Text style={styles.navLink}>Support</Text>
      </TouchableOpacity>
    </View>
  )}
        <View style={styles.navRight}>
          <TouchableOpacity style={styles.quoteButton}>
            <Text style={styles.quoteButtonText}>Get Quotation</Text>
          </TouchableOpacity>
          <View style={styles.userIcon} /> 
        </View>
      </View>

      {/* --- ABOUT US HERO --- */}
      <View style={[styles.aboutHero, { paddingHorizontal: horizontalPadding }]}>
        <Text style={styles.aboutTitle}>About us</Text>
        <Text style={styles.aboutSubtitle}>
          Explore the range of services we offer to integrate and optimize your equipment
        </Text>
      </View>

      {/* --- OUR STORY SECTION --- */}
      <View style={[styles.section, { 
        paddingHorizontal: horizontalPadding,
        flexDirection: isDesktop ? 'row' : 'column' 
      }]}>
        {/* picture here*/}
            <Image 
        source={require('../img/placeholder.png')} // Path to your local file
        style={[styles.imagePlaceholder, { width: isDesktop ? '45%' : '100%' }]} 
        resizeMode="cover" 
        />
                
        <View style={[styles.textBlock, { width: isDesktop ? '50%' : '100%', marginTop: isDesktop ? 0 : 20 }]}>
          <Text style={styles.sectionTitle}>Our Story</Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec facilisis nisi purus, 
            ut congue elit molestie quis. Phasellus quis purus turpis. Pellentesque aliquet 
            orci neque, ac convallis tortor posuere id.
          </Text>
        </View>
      </View>

      {/* --- MISSION & VISION --- */}
      <View style={[styles.section, { 
        paddingHorizontal: horizontalPadding,
        flexDirection: isDesktop ? 'row' : 'column',
        justifyContent: 'space-between'
      }]}>
        <View style={{ width: isDesktop ? '45%' : '100%', marginBottom: isDesktop ? 0 : 40 }}>
          <Text style={[styles.sectionTitle, { textAlign: 'center' }]}>Our Mission</Text>
          <Text style={[styles.bodyText, { textAlign: 'center' }]}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec facilisis nisi purus, 
            ut congue elit molestie quis. Phasellus quis purus turpis.
          </Text>
        </View>

        <View style={{ width: isDesktop ? '45%' : '100%' }}>
          <Text style={[styles.sectionTitle, { textAlign: 'center' }]}>Our Vision</Text>
          <Text style={[styles.bodyText, { textAlign: 'center' }]}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec facilisis nisi purus, 
            ut congue elit molestie quis. Phasellus quis purus turpis.
          </Text>
        </View>
      </View>

      {/* --- FOOTER --- */}
      <View style={[styles.footer, { 
        flexDirection: isDesktop ? 'row' : 'column',
        paddingHorizontal: horizontalPadding,
        gap: isDesktop ? 0 : 20 
      }]}>
        <View>
          <Text style={styles.footerText}>U-31 & 32 Century Commercial Complex</Text>
          <Text style={styles.footerText}>Brgy. Salaway, Dasmarinas Cavite</Text>
        </View>
        <View>
          <Text style={styles.footerSmallText}>Phone: (046) 686 3071</Text>
          <Text style={styles.footerSmallText}>Email: beth.demagante@wfl.com.ph</Text>
        </View>
        <Text style={styles.footerSmallText}>© WFL Equipment Integration Corp.</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  
  // Navbar
  navbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 80, borderBottomWidth: 1, borderBottomColor: '#eee' },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#1a4a8e' },
  logoSubtext: { fontSize: 8, fontWeight: 'bold', color: '#77bc1f' },
  navCenter: { flexDirection: 'row', gap: 25 },
  navLink: { fontSize: 15, color: '#333' },
  navRight: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  quoteButton: { backgroundColor: '#b3d9ff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 4 },
  quoteButtonText: { color: '#053075', fontWeight: 'bold' },
  userIcon: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#333' },

  // Hero
  aboutHero: { backgroundColor: '#0c005a', paddingVertical: 60 },
  aboutTitle: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  aboutSubtitle: { fontSize: 18, color: '#ccc', maxWidth: 600 },

  // Sections
  section: { paddingVertical: 60, alignItems: 'center' },
  
  imagePlaceholder: { height: 250, backgroundColor: '#0c005a' },

  textBlock: { paddingHorizontal: 20 },
  
  sectionTitle: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, color: '#000' },
  bodyText: { fontSize: 16, color: '#444', lineHeight: 24 },

  // Footer
  footer: { paddingVertical: 40, backgroundColor: '#e3f2fd', borderTopWidth: 1, borderTopColor: '#cfd8dc', justifyContent: 'space-between' },
  footerText: { fontSize: 14, color: '#333', fontWeight: '500' },
  footerSmallText: { fontSize: 13, color: '#555' }
});