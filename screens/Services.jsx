import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  useWindowDimensions,
  Modal 
} from 'react-native';

export default function Services({ navigation }) {
  const { width } = useWindowDimensions();
  const [menuOpen, setMenuOpen] = useState(false);
  
  const isDesktop = width > 768;
  const horizontalPadding = isDesktop ? '10%' : 20;

  // Helper component for the service cards
  const ServiceCard = ({ title }) => (
    <View style={[styles.card, { width: isDesktop ? '23%' : '100%' }]}>
      <Text style={styles.cardTitle}>{title}</Text>
      <TouchableOpacity style={styles.cardButton}>
        <Text style={styles.cardButtonText}>Learn More</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      
      {/* --- MOBILE SIDE DRAWER --- */}
      <Modal
        visible={menuOpen}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.menuOverlay}>
          <View style={styles.sideDrawer}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setMenuOpen(false)}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => { navigation.replace('Homepage'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { navigation.replace('Company'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Company</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { navigation.replace('Services'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Services</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { navigation.replace('Support'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Support</Text>
            </TouchableOpacity>



   <View style={{ flex: 1 }} /> 

                <TouchableOpacity>
                  <Text style={styles.drawerLink}>Sign-up</Text>
                </TouchableOpacity>




          </View>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
        </View>
      </Modal>

      <ScrollView style={styles.scrollContainer}>
        
        {/* --- NAVBAR --- */}
        <View style={[styles.navbar, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
          <TouchableOpacity onPress={() => navigation.replace('Homepage')}>
            <Text style={styles.logoText}>WFL</Text>
            <Text style={styles.logoSubtext}>EQUIPMENT INTEGRATION CO.</Text>
          </TouchableOpacity>

          {isDesktop ? (
            <View style={styles.navCenter}>
              <TouchableOpacity onPress={() => navigation.replace('Company')}><Text style={styles.navLink}>Company</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.replace('Services')}><Text style={styles.navLink}>Services</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.replace('Support')}><Text style={styles.navLink}>Support</Text></TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity onPress={() => setMenuOpen(true)} style={styles.hamburger}>
              <View style={styles.burgerLine} />
              <View style={styles.burgerLine} />
              <View style={styles.burgerLine} />
            </TouchableOpacity>
          )}

          <View style={styles.navRight}>
                    {isDesktop && <TouchableOpacity><Text style={styles.navLink}>Sign-up</Text></TouchableOpacity>}
                    <TouchableOpacity style={styles.quoteButton}>
                      <Text style={styles.quoteButtonText}>Get Quotation</Text>
                    </TouchableOpacity>
                  </View>
        </View>

        {/* --- SERVICES HERO --- */}
        <View style={[styles.heroSection, { paddingHorizontal: horizontalPadding, flexDirection: isDesktop ? 'row' : 'column' }]}>
          <View style={{ flex: 1, paddingRight: isDesktop ? 40 : 0 }}>
            <Text style={styles.heroTitle}>Our Services</Text>
            <Text style={styles.heroSubtitle}>
              Our online quoting system and manufacturing services make it easy to get both prototype and production parts.
            </Text>
            <View style={styles.heroButtonGroup}>
              <TouchableOpacity style={styles.outlineButton}><Text style={styles.outlineButtonText}>Contact Us</Text></TouchableOpacity>
              <TouchableOpacity style={styles.darkButton}><Text style={styles.darkButtonText}>Get Started</Text></TouchableOpacity>
            </View>
          </View>
          <View style={[styles.heroImagePlaceholder, { width: isDesktop ? '40%' : '100%', marginTop: isDesktop ? 0 : 30 }]} />
        </View>

        {/* --- EXPLORE MANUFACTURING --- */}
        <View style={[styles.section, { paddingHorizontal: horizontalPadding }]}>
          <Text style={styles.sectionHeading}>Explore Our Manufacturing Services</Text>
          <View style={styles.cardGrid}>
            <ServiceCard title="Lorem ipsum" />
            <ServiceCard title="Lorem ipsum" />
            <ServiceCard title="Lorem ipsum" />
            <ServiceCard title="Lorem ipsum" />
          </View>
        </View>

        {/* --- MANUFACTURABILITY TOOLKITS --- */}
        <View style={[styles.section, { paddingHorizontal: horizontalPadding, backgroundColor: '#f9f9f9' }]}>
          <Text style={styles.sectionHeading}>Manufacturability Toolkits</Text>
          <View style={[styles.cardGrid, { justifyContent: 'center', gap: 20 }]}>
            <ServiceCard title="Lorem ipsum" />
            <ServiceCard title="Lorem ipsum" />
            <ServiceCard title="Lorem ipsum" />
          </View>
        </View>

        {/* --- FOOTER --- */}
        <View style={[styles.footer, { paddingHorizontal: horizontalPadding, flexDirection: isDesktop ? 'row' : 'column' }]}>
          <View><Text style={styles.footerText}>U-31 & 32 Century Commercial Complex</Text></View>
          <View><Text style={styles.footerText}>Email: beth.demagante@wfl.com.ph</Text></View>
          <Text style={styles.footerText}>© WFL Equipment Integration Corp.</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { flex: 1 },
  navbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 80, borderBottomWidth: 1, borderBottomColor: '#eee' },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#1a4a8e' },
  logoSubtext: { fontSize: 8, fontWeight: 'bold', color: '#77bc1f' },
  navCenter: { flexDirection: 'row', gap: 25 },
  navLink: { fontSize: 15, color: '#333', fontWeight: '500' },
  navRight: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  quoteButton: { backgroundColor: '#b3d9ff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 4 },
  quoteButtonText: { color: '#053075', fontWeight: 'bold' },
  userIcon: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#333' },

  // Hamburger menu
  hamburger: { width: 30, height: 20, justifyContent: 'space-between' },
  burgerLine: { width: 30, height: 3, backgroundColor: '#333', borderRadius: 2 },
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  sideDrawer: { width: 250, backgroundColor: '#fff', padding: 20, paddingTop: 60 },
  closeBtn: { position: 'absolute', top: 20, right: 20 },
  closeText: { fontSize: 24, fontWeight: 'bold' },
  drawerLink: { fontSize: 18, marginBottom: 25, fontWeight: '500', color: '#1a4a8e' },

  // Hero
  heroSection: { backgroundColor: '#959595', paddingVertical: 60, alignItems: 'center' },
  heroTitle: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  heroSubtitle: { fontSize: 18, color: '#e0e0e0', marginBottom: 25, lineHeight: 24 },
  heroButtonGroup: { flexDirection: 'row', gap: 15 },
  outlineButton: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 4, minWidth: 120, alignItems: 'center' },
  outlineButtonText: { color: '#fff', fontWeight: 'bold' },
  darkButton: { backgroundColor: '#000', padding: 12, borderRadius: 4, minWidth: 120, alignItems: 'center' },
  darkButtonText: { color: '#fff', fontWeight: 'bold' },
  heroImagePlaceholder: { height: 200, backgroundColor: '#555', borderRadius: 4 },

  // Body
  section: { paddingVertical: 60 },
  sectionHeading: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  cardGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 15 },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 4, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', minHeight: 200, justifyContent: 'space-between' },
  cardTitle: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  cardButton: { backgroundColor: '#b3e5fc', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 4 },
  cardButtonText: { color: '#000', fontWeight: '500' },

  footer: { paddingVertical: 40, backgroundColor: '#e3f2fd', justifyContent: 'space-between', gap: 20 },
  footerText: { fontSize: 13, color: '#444' }
});