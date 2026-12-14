FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY robot-forge/server/package*.json ./robot-forge/server/
RUN npm ci --omit=dev --prefix robot-forge/server
COPY robot-forge/ ./robot-forge/
RUN mkdir -p /data && chown node:node /data
USER node
ENV NODE_ENV=production ROBOT_FORGE_HOST=0.0.0.0 PORT=8787 ROBOT_FORGE_DB=/data/ranks.sqlite
VOLUME ["/data"]
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node", "robot-forge/server/server.js"]
