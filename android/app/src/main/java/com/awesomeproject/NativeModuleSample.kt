package com.awesomeproject

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.nativemodulesample.specs.NativeModuleSampleSpec

class NativeModuleSample(reactContext: ReactApplicationContext) : NativeModuleSampleSpec(reactContext) {

    override fun getName() = NAME

    override fun checkIfModuleIsAvailable(promise: Promise?) {
        promise?.resolve("iamhere")
    }

    companion object {
        const val NAME = "NativeModuleSample"
    }
}