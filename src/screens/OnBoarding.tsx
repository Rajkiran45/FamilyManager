import { Alert, View, Text, StyleSheet, Pressable, Image } from 'react-native'
import React, { useState } from 'react'
import { SCREEN_CONTENT } from '../constants/content'
import { GoogleSignInButton } from '../auth/google/GoogleSignInButton'

enum HIGHLIGHT_CONTENT { "TITLE" = "TITLE", "DESCRIPTION" = "DESCRIPTION" }
type ScreenProps = {
  onChangeScreen: (i: number) => void;
  content: {
    TITLE: string;
    DESCRIPTION?: string;
    SUBTITLE: string;
    HIGHLIGHT_WORD?: string;
    HIGHLIGHT_FROM?: HIGHLIGHT_CONTENT;
    IMAGE?: string;

  },
  index: number;
      lastIndex: boolean;
}

const OnBoarding = () => {
  const [currScreen, setCurrScreen] = useState(0);

  function changeScreen(index: number) {
    setCurrScreen(index % SCREEN_CONTENT.length);
  }
  return (
    <View style={styles.mainContainer}>
      <Screen onChangeScreen={changeScreen} content={SCREEN_CONTENT[currScreen]} index={currScreen} lastIndex={currScreen === (SCREEN_CONTENT.length-1)} />
    </View>
  )
}

const Screen = ({ onChangeScreen, content, index, lastIndex }: ScreenProps) => {
  function handleGoogleSuccess() {
    Alert.alert('Welcome', 'Google sign-in completed successfully.');
  }

  return (
    <View style={styles.screenContainer}>
      {/* {content.IMAGE && <Image src={content.IMAGE} style={styles.screenImage} />} */}
      <View style={styles.titleAndTagLineContainer}>
        <Text style={styles.stepText}>STEP {index + 1}</Text>
        {/* {(content.HIGHLIGHT_WORD && content.HIGHLIGHT_FROM == "TITLE") ? (
          <View style={styles.titleContainer}>
            <Text style={styles.appTitle}>
              {content.TITLE.split(content.HIGHLIGHT_WORD)[0]}
            </Text>
            <Text style={[styles.appTitle, styles.appTitleSecondary]}>
              {content.HIGHLIGHT_WORD}
            </Text>
        {content.TITLE.split(content.HIGHLIGHT_WORD)[1] &&     <Text style={styles.appTitle}>
              {content.TITLE.split(content.HIGHLIGHT_WORD)[1]}
            </Text>}
          </View>
        ) : ( */}
         <Text style={styles.appTitle}>
          {content.TITLE}
          </Text>
        {/* )} */}
        <Text style={styles.appTagline}>{content.SUBTITLE}</Text>
      </View>
      {content.DESCRIPTION && <Text style={styles.appDescription}>{content.DESCRIPTION}</Text>}
      <View style={styles.bottomControls}>
        <View style={styles.dotsNavigator}>
          {[...new Array(SCREEN_CONTENT.length).fill(1)].map((_, i) => {
            return (
              <Pressable
                key={i}
                onPress={() => onChangeScreen(i)}
                style={[
                  styles.dot,
                  index === i && styles.active
                ]}
              />
            );
          })}
        </View>
        {lastIndex ? (
          <GoogleSignInButton onSuccess={handleGoogleSuccess} />
        ) : (
          <Pressable style={styles.nextButton} onPress={() => {
            
             onChangeScreen(index + 1)
            
          }}>
            <Text style={styles.nextText}>Next</Text>
            <Image source={require('../../assets/right-icon.png')} style={styles.rightIcon} />
          </Pressable>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  screenContainer: {
    backgroundColor: '#FEFFD4',
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center',
    gap: 32,
  },
  titleAndTagLineContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '-30%',
    gap: 4,
    justifyContent: 'center'
  },
  appTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    marginVertical: 4,
  },
  stepText: {
    fontSize: 14,
    color: '#416900',
    fontWeight: 900,
    marginVertical: 0,
    fontFamily: 'Open Sans'
  },
  appDescription: {
    backgroundColor: '#F0EFD780',
    borderColor: '#FFFFFF80',
    borderStyle: 'solid',
    borderWidth: 1,
    lineHeight: 20,
    textAlign: 'center',
    width: '90%',
    borderRadius: 12,
    fontSize: 16,
    fontFamily: 'OpenSans',
    paddingVertical: 16,
    paddingHorizontal: 8,
    color: '#5F5F50'

  },
  appTagline: {
    color: '#1C1C10',
    fontFamily: 'LobsterTwo-Regular',
    fontWeight: 600,
    paddingHorizontal: '5%',
    textAlign: 'center',
    fontSize: 24
  },
  bottomControls: {
    flexDirection: 'column',
    gap: 24,
    width: '90%',
  },
  titleContainer:{
    flexDirection:"row",
    alignItems:"center",
    gap: 4,
    justifyContent:"center",
    flexWrap: "wrap"
  },
  dotsNavigator: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: '70%',
    backgroundColor: '#ddd'
  },
  active: {
    width: 36,
    borderRadius: 12,
    backgroundColor: '#A0FB00'
  },
  nextButton: {
    backgroundColor: '#A2FE00',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 36,
    paddingHorizontal: 30,
    paddingVertical: 15,
    gap: 12,
  },
  rightIcon: {
    width: 30,
    height: 30
  },
  nextText: {
    fontSize: 20,
    fontWeight: 600
  },
  screenImage: {
    height: '50%',
    objectFit: 'contain',
    transform: [{ translateY: '-10%' }]
  },
  appTitleSecondary: {
    color: "#538400"
  }
})

export default OnBoarding
