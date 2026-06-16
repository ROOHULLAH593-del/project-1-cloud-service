const { ImageKit } = require('@imagekit/nodejs')

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer) {
    const result = await imageKit.files.upload({
        file: buffer.toString("base64"),
        fileName: "music.png"
    })
    return result
}

module.exports = uploadFile;